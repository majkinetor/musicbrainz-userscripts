"""Download the MusicBrainz dumps we need, with resume and checksum verification.

Two tarballs:

  mbdump-edit.tar.bz2    ~15 GB - edit, edit_note, vote, edit_<entity>, edit_data
  mbdump-editor.tar.bz2  ~80 MB - editor_sanitized, for editor id -> username

Downloads are cached per dump id under the data directory and verified against
the published SHA256SUMS. A verified file is never re-downloaded, so re-running
on a day when MetaBrainz has not rotated the dump (they publish twice a week)
costs no network at all.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

BASE = 'https://data.metabrainz.org/pub/musicbrainz/data/fullexport'

EDIT_DUMP = 'mbdump-edit.tar.bz2'
EDITOR_DUMP = 'mbdump-editor.tar.bz2'

# A stalled transfer must not hang the run. curl's own --retry does not fire on
# a connection that stays open but stops moving data (2026-09-23: 10% in, then
# nothing until the task's 8 h limit killed it), so curl is told to give up when
# the rate stays under STALL_MIN_BYTES/s for STALL_SECONDS, and the loop below
# resumes the partial file (--continue-at -) after a growing pause.
STALL_SECONDS = int(os.environ.get('METRICS_STALL_SECONDS', '120'))
STALL_MIN_BYTES = int(os.environ.get('METRICS_STALL_MIN_BYTES', '1024'))
DOWNLOAD_ATTEMPTS = int(os.environ.get('METRICS_DOWNLOAD_ATTEMPTS', '10'))
RETRY_PAUSE_SECONDS = int(os.environ.get('METRICS_RETRY_PAUSE_SECONDS', '30'))
RETRY_PAUSE_MAX = 300

# MetaBrainz serves about 1.1 MB/s per connection (measured 2026-12-30), so the 16 GB
# dump took 4 h over one. Four connections got 3.8-4.0 MB/s. Keep the number small: it
# is their bandwidth. 1 turns it off.
CONNECTIONS = int(os.environ.get('METRICS_CONNECTIONS', '4'))
CHUNK_BYTES = int(os.environ.get('METRICS_CHUNK_BYTES', str(256 * 2**20)))
PROGRESS_SECONDS = 60


def _get(url: str) -> str:
    request = urllib.request.Request(url, headers={'User-Agent': 'mb-userscripts-script-metrics/1.0'})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read().decode('utf8')


def latest_dump_id() -> str:
    """e.g. '20260905-002519'."""
    return _get(f'{BASE}/LATEST').strip()


def checksums(dump_id: str) -> dict[str, str]:
    """filename -> sha256, from the dump's published SHA256SUMS."""
    result: dict[str, str] = {}
    for line in _get(f'{BASE}/{dump_id}/SHA256SUMS').splitlines():
        parts = line.split()
        if len(parts) == 2:
            digest, name = parts
            result[name.lstrip('*')] = digest
    return result


def sha256_of(path: Path, label: str) -> str:
    digest = hashlib.sha256()
    size = path.stat().st_size
    read = 0
    with path.open('rb') as handle:
        while chunk := handle.read(1 << 24):
            digest.update(chunk)
            read += len(chunk)
            if size:
                print(f'\r  verifying {label}: {100 * read // size}%', end='', file=sys.stderr, flush=True)
    print('', file=sys.stderr)
    return digest.hexdigest()


def fetch_with_retries(url: str, target: Path, name: str) -> None:
    """curl `url` into `target`, resuming across stalls and dropped connections.

    Each attempt continues from whatever is already on disk, so a retry costs only
    the part still missing. Gives up after DOWNLOAD_ATTEMPTS attempts.
    """
    for attempt in range(1, DOWNLOAD_ATTEMPTS + 1):
        have = target.stat().st_size if target.exists() else 0
        note = f' (resuming at {have / 2**20:,.0f} MiB)' if have else ''
        print(f'  {name}: downloading from {url}{note} - attempt {attempt}/{DOWNLOAD_ATTEMPTS}', file=sys.stderr, flush=True)
        # curl handles resume and a progress meter better than urllib does. No curl
        # --retry: its retries restart from the offset THIS curl began at, so a stall
        # at 60% of the 15 GB file would re-download all of that run's progress, up to
        # five times. This loop resumes from what is actually on disk instead.
        command = [
            'curl', '--fail', '--location',
            '--speed-limit', str(STALL_MIN_BYTES), '--speed-time', str(STALL_SECONDS),
            '--continue-at', '-', '--output', str(target), url,
        ]
        started = time.monotonic()
        code = subprocess.run(command).returncode
        if code == 0:
            if attempt > 1:
                print(f'  {name}: completed on attempt {attempt}', file=sys.stderr, flush=True)
            return
        got = (target.stat().st_size if target.exists() else 0) - have
        why = (f'stalled: under {STALL_MIN_BYTES} B/s for {STALL_SECONDS}s' if code == 28
               else f'curl exit {code}')
        print(f'  {name}: attempt {attempt} failed after {time.monotonic() - started:,.0f}s, '
              f'+{got / 2**20:,.0f} MiB - {why}', file=sys.stderr, flush=True)
        if attempt == DOWNLOAD_ATTEMPTS:
            break
        pause = min(RETRY_PAUSE_SECONDS * attempt, RETRY_PAUSE_MAX)
        print(f'  {name}: retrying in {pause}s', file=sys.stderr, flush=True)
        time.sleep(pause)
    raise SystemExit(f'download of {name} failed after {DOWNLOAD_ATTEMPTS} attempts')


def ranged_size(url: str) -> int | None:
    """The file's size when the server honours Range requests, else None."""
    request = urllib.request.Request(url, headers={
        'User-Agent': 'mb-userscripts-script-metrics/1.0', 'Range': 'bytes=0-0'})
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            if response.status == 206:
                return int(response.headers['Content-Range'].rsplit('/', 1)[1])
    except (OSError, TypeError, ValueError) as error:
        print(f'  range check failed ({error})', file=sys.stderr, flush=True)
    return None


def fetch_chunk(url: str, part: Path, start: int, size: int, label: str, stop: threading.Event) -> None:
    """curl bytes [start, start + size) into `part`, resuming like fetch_with_retries.

    curl's --continue-at does not combine with --range, so the range starts after what
    is on disk and curl's output is appended. Success is the exact size, not only curl's
    exit code: a server that ignores the range sends the whole file with exit 0.
    """
    for attempt in range(1, DOWNLOAD_ATTEMPTS + 1):
        if stop.is_set():
            return
        have = part.stat().st_size if part.exists() else 0
        if have > size:
            part.unlink()
            have = 0
        code = 0
        if have < size:
            with part.open('ab') as out:
                code = subprocess.run([
                    'curl', '--fail', '--location', '--silent', '--show-error',
                    '--speed-limit', str(STALL_MIN_BYTES), '--speed-time', str(STALL_SECONDS),
                    '--range', f'{start + have}-{start + size - 1}', url,
                ], stdout=out).returncode
        got = part.stat().st_size
        if got == size:
            return
        why = f'stalled: under {STALL_MIN_BYTES} B/s for {STALL_SECONDS}s' if code == 28 else f'curl exit {code}'
        print(f'  {label}: attempt {attempt}/{DOWNLOAD_ATTEMPTS} left it at {got:,} of {size:,} bytes - {why}',
              file=sys.stderr, flush=True)
        if attempt < DOWNLOAD_ATTEMPTS:
            stop.wait(min(RETRY_PAUSE_SECONDS * attempt, RETRY_PAUSE_MAX))
    raise RuntimeError(f'download of {label} failed after {DOWNLOAD_ATTEMPTS} attempts')


def fetch_parallel(url: str, target: Path, name: str, total: int) -> None:
    """Download `url` in chunks over CONNECTIONS connections.

    Small chunks rather than one big range per connection, so a slow connection holds up
    one chunk and not a quarter of the file. Finished chunks are appended to `target` in
    order and deleted: `target` is always a prefix of the file, which is what makes an
    interrupted run resumable, and the disk never holds the dump twice.
    """
    done = (target.stat().st_size if target.exists() else 0) // CHUNK_BYTES
    if target.exists() and target.stat().st_size == total:
        return
    with target.open('ab') as out:
        out.truncate(done * CHUNK_BYTES)
    count = -(-total // CHUNK_BYTES)

    def part(index: int) -> Path:
        return target.with_name(f'{target.name}.part{index:04d}')

    note = f' (resuming at {done * CHUNK_BYTES / 2**20:,.0f} MiB)' if done else ''
    print(f'  {name}: downloading from {url}{note} - {total / 2**20:,.0f} MiB over {CONNECTIONS} connections',
          file=sys.stderr, flush=True)
    stop = threading.Event()
    started = time.monotonic()
    base = done * CHUNK_BYTES + sum(p.stat().st_size for p in target.parent.glob(f'{target.name}.part*'))

    def report() -> None:
        while not stop.wait(PROGRESS_SECONDS):
            try:
                have = target.stat().st_size + sum(
                    p.stat().st_size for p in target.parent.glob(f'{target.name}.part*'))
            except FileNotFoundError:   # a chunk was joined and deleted while we looked
                continue
            rate = max(have - base, 1) / (time.monotonic() - started)
            print(f'  {name}: {min(100, 100 * have // total)}% of {total / 2**20:,.0f} MiB, '
                  f'{rate / 1e6:.1f} MB/s, {max(total - have, 0) / rate / 60:,.0f} min left',
                  file=sys.stderr, flush=True)

    threading.Thread(target=report, daemon=True).start()
    pool = ThreadPoolExecutor(CONNECTIONS)
    try:
        jobs = [(i, pool.submit(fetch_chunk, url, part(i), i * CHUNK_BYTES,
                                min(CHUNK_BYTES, total - i * CHUNK_BYTES), f'{name} chunk {i + 1}/{count}', stop))
                for i in range(done, count)]
        for index, job in jobs:
            job.result()
            with part(index).open('rb') as chunk, target.open('ab') as out:
                shutil.copyfileobj(chunk, out, 1 << 24)
            part(index).unlink()
    except RuntimeError as error:
        raise SystemExit(str(error)) from error
    finally:
        stop.set()
        pool.shutdown(wait=True, cancel_futures=True)
    took = time.monotonic() - started
    print(f'  {name}: downloaded in {took / 60:,.1f} min, {(total - base) / max(took, 0.001) / 1e6:.1f} MB/s',
          file=sys.stderr, flush=True)


def download(dump_id: str, name: str, dest_dir: Path, expected: str | None) -> Path:
    """Fetch `name` into `dest_dir`, resuming a partial file, then verify it.

    A `<file>.verified` marker records the digest we already checked, so repeat
    runs skip both the download and the (not free) rehash of a 15 GB file.
    """
    dest_dir.mkdir(parents=True, exist_ok=True)
    target = dest_dir / name
    marker = dest_dir / f'{name}.verified'

    if target.exists() and marker.exists():
        if not expected or marker.read_text(encoding='utf8').strip() == expected:
            print(f'  {name}: already downloaded and verified', file=sys.stderr)
            return target

    url = f'{BASE}/{dump_id}/{name}'
    total = ranged_size(url) if CONNECTIONS > 1 else None
    if total and total > CHUNK_BYTES:
        fetch_parallel(url, target, name, total)
    else:
        fetch_with_retries(url, target, name)

    if expected:
        actual = sha256_of(target, name)
        if actual != expected:
            raise SystemExit(
                f'checksum mismatch for {name}\n  expected {expected}\n  actual   {actual}\n'
                f'Delete {target} and re-run.'
            )
        marker.write_text(expected, encoding='utf8')
        print(f'  {name}: checksum OK', file=sys.stderr)
    return target


DUMP_DIR_NAME = re.compile(r'^\d{8}-\d{6}$')


def prune_old_dumps(data_dir: Path, keep: str) -> None:
    """Delete every cached dump but `keep` (#628).

    Each dump id gets its own ~15 GB directory, and MetaBrainz publishes twice a
    week, so kept dumps filled 98 GB in three weeks. An ingest reads one whole
    dump and the database holds what it needs, so an older dump is never read
    again. Pruning happens before the download, so the disk never holds two.
    """
    if not data_dir.is_dir():
        return
    for entry in sorted(data_dir.iterdir()):
        if entry.is_dir() and entry.name != keep and DUMP_DIR_NAME.match(entry.name):
            size = sum(f.stat().st_size for f in entry.rglob('*') if f.is_file())
            shutil.rmtree(entry)
            print(f'  removed old dump {entry.name} ({size / 2**30:,.1f} GiB)', file=sys.stderr)


def ensure_dumps(data_dir: Path, dump_id: str | None = None) -> dict:
    """Make sure both tarballs are present and verified. Returns run metadata."""
    dump_id = dump_id or latest_dump_id()
    print(f'Dump: {dump_id}', file=sys.stderr)
    prune_old_dumps(data_dir, keep=dump_id)

    try:
        sums = checksums(dump_id)
    except Exception as error:  # noqa: BLE001 - a missing SHA256SUMS is not fatal
        print(f'  warning: could not read SHA256SUMS ({error}); skipping verification', file=sys.stderr)
        sums = {}

    dump_dir = data_dir / dump_id
    edit_path = download(dump_id, EDIT_DUMP, dump_dir, sums.get(EDIT_DUMP))
    editor_path = download(dump_id, EDITOR_DUMP, dump_dir, sums.get(EDITOR_DUMP))

    meta = {
        'dump_id': dump_id,
        'edit_dump': str(edit_path),
        'editor_dump': str(editor_path),
        'edit_dump_bytes': edit_path.stat().st_size,
    }
    (dump_dir / 'run-meta.json').write_text(json.dumps(meta, indent=2), encoding='utf8')
    return meta


if __name__ == '__main__':
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--data-dir', default='/data')
    parser.add_argument('--dump-id', default=None, help='pin a specific dump instead of LATEST')
    args = parser.parse_args()
    print(json.dumps(ensure_dumps(Path(args.data_dir), args.dump_id), indent=2))
