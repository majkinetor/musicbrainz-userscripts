"""Tests for fetch.fetch_parallel, against a local HTTP server.

    python tools/test_fetch_parallel.py

A chunk that stalls and resumes, an interrupted download picked up again, a server
that ignores ranges, and a chunk that never completes. Takes a few seconds.
"""
from __future__ import annotations

import hashlib
import http.server
import importlib
import os
import sys
import tempfile
import threading
from pathlib import Path

os.environ.update(METRICS_STALL_SECONDS='2', METRICS_STALL_MIN_BYTES='1024',
                  METRICS_DOWNLOAD_ATTEMPTS='3', METRICS_RETRY_PAUSE_SECONDS='1',
                  METRICS_CONNECTIONS='4', METRICS_CHUNK_BYTES=str(2**20))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'src'))
fetch = importlib.import_module('fetch')

CHUNK = 2**20
PAYLOAD = os.urandom(9 * CHUNK + 12345)     # the last chunk is a short one
DIGEST = hashlib.sha256(PAYLOAD).hexdigest()
MODE = {'ranges': True, 'stall_once': None, 'stall_always': None}
SEEN: list[int] = []
STOP = threading.Event()


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        rng = self.headers.get('Range')
        first, last = 0, len(PAYLOAD) - 1
        if rng and MODE['ranges']:
            a, b = rng.split('=')[1].split('-')
            first, last = int(a), int(b or last)
            self.send_response(206)
            self.send_header('Content-Range', f'bytes {first}-{last}/{len(PAYLOAD)}')
        else:
            self.send_response(200)
        body = PAYLOAD[first:last + 1]
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if len(body) > 1:
            SEEN.append(first)
        always = MODE['stall_always'] is not None and first // CHUNK == MODE['stall_always']
        try:
            if always or first == MODE['stall_once']:
                MODE['stall_once'] = None
                self.wfile.write(body[:1000])
                self.wfile.flush()
                STOP.wait(30)
                return
            self.wfile.write(body)
        except OSError:
            pass            # the client hung up: the range check, or a stall given up on


server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
fetch.BASE = f'http://127.0.0.1:{server.server_address[1]}'
fails = 0


def check(ok: bool, msg: str) -> None:
    global fails
    print(('ok  : ' if ok else 'FAIL: ') + msg)
    fails += not ok


def run(folder: Path) -> Path:
    SEEN.clear()
    return fetch.download('d', 'dump.bin', folder, DIGEST)


with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)

    MODE['stall_once'] = 3 * CHUNK
    target = run(root / 'a')
    check(target.read_bytes() == PAYLOAD, 'one chunk stalls: file complete and byte-identical')
    check(3 * CHUNK + 1000 in SEEN, 'one chunk stalls: resumed after the bytes it had')
    check(not list(target.parent.glob('*.part*')), 'no chunk files left')

    # as an interrupted run leaves it: two chunks joined, a third half appended, a later one partial
    folder = root / 'b'
    folder.mkdir()
    (folder / 'dump.bin').write_bytes(PAYLOAD[:2 * CHUNK + 500])
    (folder / 'dump.bin.part0005').write_bytes(PAYLOAD[5 * CHUNK:5 * CHUNK + 700])
    target = run(folder)
    check(target.read_bytes() == PAYLOAD, 'interrupted: file complete and byte-identical')
    check(min(SEEN) == 2 * CHUNK and 5 * CHUNK + 700 in SEEN, 'interrupted: fetched only what was missing')

    MODE['ranges'] = False
    target = run(root / 'c')
    check(target.read_bytes() == PAYLOAD and len(SEEN) <= 2, 'ranges ignored: falls back to one download')
    MODE['ranges'] = True

    MODE['stall_always'] = 4
    try:
        run(root / 'd')
        check(False, 'dead chunk: should have raised')
    except SystemExit as error:
        check('after 3 attempts' in str(error), f'dead chunk: gives up cleanly - "{error}"')

STOP.set()
server.shutdown()
print(f'\n{fails} FAIL' if fails else '\nALL PASS')
sys.exit(1 if fails else 0)
