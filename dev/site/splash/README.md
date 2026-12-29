# Splash animation

The animated splash of the MusicBrainz tools' homepage: a painted alien with headphones floats in front of her holograms, while the big one shows the logos of the userscripts one after another. The video is a seamless 48-second loop without sound, 1776×1178 at 30 frames a second.

This folder holds everything the video is made from: the painting, the code that moves it and the script that builds it. The finished video is not kept here.

## Regenerate the video

You need:

- Windows, for its fonts Courier New and Segoe UI Bold (the text on the holograms)
- Python 3.11 and the packages in [`requirements.txt`](requirements.txt)
- [ffmpeg](https://ffmpeg.org) on the `PATH`, with x264 and VP9
- an Nvidia card with 6 GB of memory
- 16 GB of memory and 20 GB of free disk

Then, in this folder:

```
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\python build.py
```

The result is `work/splash.mp4` (best quality, 27 MB) and `work/splash.webm` (for the web, 8 MB).

`work/wide.mp4` is the same video with 464 more pixels on the left, 2240×1178, for windows wider than the picture. The sleeve, the collar, the coat and the cable go on there, up to a rim with stars outside it.

A full build takes about 20 minutes on a 16-core laptop with an RTX 3060. It stops at the first error and shows the log; run it again and it goes on with the stage that failed.

| Command                       | What it does                      |
| ----------------------------- | --------------------------------- |
| `python build.py`             | runs the stages that have not run |
| `python build.py --from head` | runs that stage and all after it  |
| `python build.py final web`   | runs only these stages            |
| `python build.py --list`      | lists the stages and what is done |

`work/` is ignored by git and can be deleted at any time.

## The homepage's version

The homepage plays a longer loop with music. She nods on the beat, stars twinkle behind the see-through wall, and the picture goes on to both sides, 2608×1178. To make it, in Git Bash:

```
LOOP=64 .venv/Scripts/python build.py
cd homepage
./encode.sh master
./encode.sh wide & ./encode.sh cut & ./encode.sh small & ./encode.sh posters & wait
python edge.py
```

`LOOP=64` builds 64 seconds at 30 frames a second into `work64/`. `encode.sh` plays them at 31.25, which makes 61.44 seconds: 32 bars of the music at 125 beats a minute. It writes the videos the page uses to `docs/assets/video`, and `edge.py` the strip that fades the picture into the stars below it.

`python audio_loop.py <track> <folder>` cuts the music out of the track as a seamless loop. The track is not in the repo; the finished loop is `docs/assets/audio/loop.mp3`.

## Stages

| Stage     | What it makes                                             | Time     |
| --------- | --------------------------------------------------------- | -------- |
| `unpack`  | the painted layers, and all of them together              | 15 s     |
| `prepare` | her, cut out from the background                          | 30 s     |
| `parts`   | the pieces that move: strings, hands, eyes, mouths, stars | 30 s     |
| `hair`    | the hair, for every frame                                 | 1.5 min  |
| `head`    | the head as separate layers, and what is behind it        | 1.5 min  |
| `frames`  | floating, holograms, robots and stars, for every frame    | 12.5 min |
| `clean`   | the same with the hands and the strings, as video         | 2 min    |
| `final`   | the face and the head movements, `splash.mp4`             | 1.5 min  |
| `wide`    | the painted left side, `wide.mp4`                         | 3 min    |
| `see`     | the see-through wall, twinkling stars, both sides         | 5 min    |
| `web`     | `splash.webm`                                             | 1 min    |

## Where to change what

The code is in `src/`. Each file starts with a line on what it does, and its settings are at the top. After a change, run the build from the stage in the last column.

| To change                             | File                                 | Setting                        | From     |
| ------------------------------------- | ------------------------------------ | ------------------------------ | -------- |
| The painting                          | [`art/layers/`](art/layers)          |                                | `unpack` |
| Floating of her body                  | [`floating.py`](src/floating.py)     | `AMP`, `DRIFT`, `TILT`         | `hair`   |
| Hair                                  | [`hair.py`](src/hair.py)             | `AMP_`                         | `hair`   |
| Logos, their names and order          | [`hologram.py`](src/hologram.py)     | `KEYS`, `NAME`                 | `frames` |
| Speed of the logos                    | [`hologram.py`](src/hologram.py)     | `TYPE`, `HOLD`, `GONE`, `MOVE` | `frames` |
| Flicker of the big hologram           | [`hologram.py`](src/hologram.py)     | `FLICK`                        | `frames` |
| Holograms behind her and their light  | [`back_light.py`](src/back_light.py) | `FLICK`, `LIGHT`, `GLOW`       | `frames` |
| Small robots                          | [`robots.py`](src/robots.py)         | `AMP`, `DRIFT`                 | `frames` |
| Hands and strings                     | [`gpu_hands.py`](src/gpu_hands.py)   |                                | `clean`  |
| Blinks                                | [`gpu_bop.py`](src/gpu_bop.py)       | `PLAN`                         | `final`  |
| Head bop                              | [`gpu_bop.py`](src/gpu_bop.py)       | `BEAT`, `N`, `NOD`             | `final`  |
| Words she mouths                      | [`gpu_bop.py`](src/gpu_bop.py)       | `WORDS`                        | `final`  |
| Smile                                 | [`smile.py`](src/smile.py)           | `LIFT`, `WIDE`                 | `final`  |
| The painted left side                 | [`side.py`](src/side.py)             | `COAT`, `CABLE`, `RIM`, `arm`  | `wide`   |
| Stars behind the wall                 | [`see_through.py`](src/see_through.py) | `CLEAR`, `STAR`, `TWINKLE`   | `see`    |
| Strings left out                      | [`strings.py`](src/strings.py)       | `OFF`                          | `parts`  |
| Small head movements between the bops | [`gpu_final.py`](src/gpu_final.py)   | `MV`                           | `final`  |

- The logos are read from the userscripts in this repo, so a changed icon changes the video. A new logo has to be drawn in [`logos.py`](src/logos.py) first.
- The picture repeats every 16 seconds and the logos every 48 (64 with `LOOP=64`). Keep both, or the loop will show a jump.
- Keep the names and the numbers of the layers: the code finds them by both.

The layers were painted in Krita. The Krita file is not in the repo because of its size (53 MB). To bring in a repainted one, run `python src/from_krita.py <file.kra>`: it replaces the pictures in `art/layers/`. Then build from `unpack`.

To look at single frames of the last stage instead of the whole video, run `python ../src/gpu_final.py f 5 100,200` in `work/`, with `HV=b` and `SHADE=.25` in the environment as [`build.py`](build.py) sets them.

## Art

| File                                                                   | What it is                                                       |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [`layers/`](art/layers)                                                | the painting, 28 lossless layers of 3555×2358, the top one first |
| [`lineart.webp`](art/lineart.webp)                                     | the original line art                                            |
| [`eyes_closed.webp`](art/eyes_closed.webp)                             | the face with closed eyes                                        |
| [`mouth_a.webp`](art/mouth_a.webp), [`mouth_b.webp`](art/mouth_b.webp) | the mouths for the words                                         |
| [`sky.webp`](art/sky.webp)                                             | the stars outside the rim, a tile that repeats sideways          |
| [`rim_right.webp`](art/rim_right.webp)                                 | the rim on the right, the left one mirrors it                    |
| [`clothes_behind_hologram.npz`](art/clothes_behind_hologram.npz)       | the clothes the big hologram covers                              |
