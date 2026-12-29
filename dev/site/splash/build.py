"""Builds the splash video from the painted pictures in art/.

python build.py                 every stage that has not run yet
python build.py --from hair     that stage and all after it, again
python build.py parts final     only these stages, again
python build.py --list          the stages

Everything is written to work/ (about 20 GB), the finished video to work/splash.mp4 and work/splash.webm.
"""
import argparse, os, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
LOOP = int(os.environ.get('LOOP', 48))              # seconds: 48, or 64 for the version with music (its nods are on the beat)
SRC, WORK = HERE / 'src', HERE / ('work' if LOOP == 48 else f'work{LOOP}')
FRAMES, FPS = LOOP * 30, 30
CPUS = max(1, min(11, (os.cpu_count() or 4) - 5))   # each frame process takes about 1 GB of memory
SIDES = max(k for k in (1, 2, 3, 4, 5, 6, 8, 9, 10) if k <= CPUS)   # processes that paint the side: has to divide FRAMES
PARTS = 2                                           # processes on the graphics card at once: 6 GB holds two

ENV = dict(os.environ, HV='b', SHADE='.25', OMP_NUM_THREADS='1', OPENBLAS_NUM_THREADS='1')


def py(script, *args):
    return [sys.executable, str(SRC / f'{script}.py'), *map(str, args)]


def split(script, *args, n=CPUS):
    return [py(script, *args, k, n) for k in range(n)]


def gpu(script, *args):
    size = FRAMES // PARTS
    return [py(script, *args, k * size, size) for k in range(PARTS)]


def ffmpeg(*args):
    return ['ffmpeg', '-y', '-v', 'error', *map(str, args)]


def join(files, out, *args):
    (WORK / f'{out}.txt').write_text(''.join(f"file '{f}'\n" for f in files))
    return [ffmpeg('-f', 'concat', '-i', f'{out}.txt', '-c', 'copy', *args, out)]


def webm(k, n=4):
    size = FRAMES // n
    return ffmpeg('-ss', k * size / FPS, '-i', 'splash.mp4', '-frames:v', size, '-an', '-c:v', 'libvpx-vp9', '-crf', 30, '-b:v', 0,
                  '-deadline', 'good', '-cpu-used', 3, '-row-mt', 1, '-tile-columns', 2, '-threads', 4, '-g', 240, '-pix_fmt', 'yuv420p', f'web_{k}.webm')


# name, folders it fills (emptied first), groups of commands: the commands of one group run at the same time
clean, final = ([f'{n}_{k * FRAMES // PARTS}.{x}' for k in range(PARTS)] for n, x in (('clean', 'mkv'), ('final', 'mp4')))
STAGES = [
    ('unpack', ['lay'], lambda: [[py('unpack')]]),
    ('prepare', [], lambda: [[py('prepare')]]),
    ('parts', [], lambda: [[py('band'), py('prism_empty'), py('prism_under'), py('string_lines'), py('string_under'), py('hand_cut'), py('closed_eyes'), py('mouths')],
                           [py('stars'), py('head_mask'), py('hand_fill'), py('strings', 'x'), py('hologram', '0', '1')]]),
    ('hair', ['hs'], lambda: [split('frames', 'hs')]),
    ('head', ['hb2'], lambda: [[py('head_layers', 'body')], split('head_layers', 'x'), [py('body_behind')]]),
    ('frames', ['base', 'preb'], lambda: [split('frames', 'rob')]),
    ('clean', [], lambda: [gpu('gpu_clean', 'seg'), join(clean, 'clean.mkv')]),
    ('final', [], lambda: [gpu('gpu_final', 'seg', '5'), join(final, 'splash.mp4', '-movflags', '+faststart')]),
    ('wide', [], lambda: [[py('side', 'seg', k * FRAMES // SIDES, FRAMES // SIDES) for k in range(SIDES)], join([f'side_{k * FRAMES // SIDES}.mkv' for k in range(SIDES)], 'side.mkv'),
                          [ffmpeg('-i', 'side.mkv', '-i', 'splash.mp4', '-filter_complex', f'[0]setpts=N/{FPS}/TB[l];[1]setpts=N/{FPS}/TB[r];[l][r]hstack', '-frames:v', FRAMES, '-r', FPS, '-an', '-c:v', 'libx264', '-crf', 14, '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'wide.mp4')]]),
    ('see', [], lambda: [[py('see_through', 'f', 0)], [py('see_through', 'seg', k * FRAMES // SIDES, FRAMES // SIDES) for k in range(SIDES)], join([f'wide_{k * FRAMES // SIDES}.mkv' for k in range(SIDES)], 'see.mkv')]),
    ('web', [], lambda: [[webm(k) for k in range(4)], join([f'web_{k}.webm' for k in range(4)], 'splash.webm')]),
]
NAMES = [s[0] for s in STAGES]


def run(stage):
    name, folders, groups = stage
    log = WORK / 'logs'
    log.mkdir(exist_ok=True)
    (WORK / f'{name}.done').unlink(missing_ok=True)
    for f in folders:
        shutil.rmtree(WORK / f, ignore_errors=True)
        (WORK / f).mkdir()
    start = time.time()
    print(f'{name} ...', flush=True)
    for g, group in enumerate(groups()):
        def one(job):
            file = log / f'{name}_{g}_{job[0]}.log'
            with open(file, 'w') as out:
                return subprocess.run(job[1], cwd=WORK, env=ENV, stdout=out, stderr=subprocess.STDOUT).returncode, file
        with ThreadPoolExecutor(len(group)) as pool:
            bad = [f for code, f in pool.map(one, enumerate(group)) if code]
        if bad:
            sys.exit(f'{name} failed, see {bad[0]}\n\n{bad[0].read_text(errors="replace")[-2000:]}')
    (WORK / f'{name}.done').touch()
    print(f'{name} done in {time.time() - start:.0f} s', flush=True)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('stage', nargs='*', choices=[[], *NAMES], help='run only these')
    a.add_argument('--from', dest='start', choices=NAMES, help='run this stage and all after it')
    a.add_argument('--list', action='store_true', help='show the stages')
    a = a.parse_args()
    if a.list:
        return print('\n'.join(f'{n}{"  (done)" if (WORK / f"{n}.done").exists() else ""}' for n in NAMES))
    WORK.mkdir(exist_ok=True)
    if a.start:
        todo = NAMES[NAMES.index(a.start):]
    else:
        todo = a.stage or [n for n in NAMES if not (WORK / f'{n}.done').exists()]
    for s in STAGES:
        if s[0] in todo:
            run(s)


if __name__ == '__main__':
    main()
