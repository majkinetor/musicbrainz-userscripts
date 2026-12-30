# Splash animation

The animated splash of the MusicBrainz tools' homepage: a painted alien with headphones floats in front of her holograms, while the big one shows the logos of the userscripts one after another. The video is a seamless 48-second loop without sound, 1848×1178 at 30 frames a second.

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

A full build takes about 20 minutes on a 16-core laptop with an RTX 3060. It stops at the first error and shows the log; run it again and it goes on with the stage that failed.

| Command                       | What it does                      |
| ----------------------------- | --------------------------------- |
| `python build.py`             | runs the stages that have not run |
| `python build.py --from head` | runs that stage and all after it  |
| `python build.py final web`   | runs only these stages            |
| `python build.py --list`      | lists the stages and what is done |

`work/` is ignored by git and can be deleted at any time.

## The homepage's version

The homepage plays a longer loop with music. She nods on the beat, the light of the hologram flickers on her face and stars twinkle behind the see-through wall. Wide windows get a picture that goes on to the right, 2216×1178, with the rest of the hull and the stars outside it. To make it all, in Git Bash:

```
bash homepage/make.sh
```

It writes the videos and first pictures the page uses to `docs/assets/video`, takes about 1.5 hours and needs 60 GB of free disk. What it does:

1. Builds 64 seconds at 30 frames a second into `work64/`. The page plays them at 31.25, which makes 61.44 seconds: 32 bars of the music at 125 beats a minute.
2. Builds the same into `half64/` with the wall at half its brightness. The difference between the two is exactly the wall that can be seen, and there the stars show through.
3. Builds both again for the wide picture, without the fourth string. The painting cuts that one off, so [`long_string.py`](src/long_string.py) draws it whole.
4. Puts the stars in, adds the right side and encodes.

`python homepage/audio_loop.py <track> <folder>` cuts the music out of the track as a seamless loop. The track is not in the repo; the finished loop is `docs/assets/audio/loop.mp3`.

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
| Light of the hologram on her face     | [`face_light.py`](src/face_light.py) | `FACE_LIGHT`                   | `final`  |
| Eyes                                  | [`eyes.py`](src/eyes.py)             | `new_eyes`, `INSIDE`           | `final`  |
| Stars behind the wall                 | [`see_wall.py`](src/see_wall.py)     | `CLEAR`, `STAR`, `TWINKLE`     | homepage |
| Right side of the wide picture        | [`wide_wall.py`](src/wide_wall.py)   | `RIGHT`, `RX`, `RY`            | homepage |
| Fourth string in the wide picture     | [`long_string.py`](src/long_string.py) | `ROOT`, `TIP`                | homepage |
| Strings left out                      | [`strings.py`](src/strings.py)       | `OFF`                          | `parts`  |
| Small head movements between the bops | [`gpu_final.py`](src/gpu_final.py)   | `MV`                           | `final`  |

- `homepage` in the last column means step 4 of [`make.sh`](homepage/make.sh).
- The logos are read from the userscripts in this repo, so a changed icon changes the video. A new logo has to be drawn in [`logos.py`](src/logos.py) first.
- The picture repeats every 16 seconds and the logos every 48 (64 with `LOOP=64`). Keep both, or the loop will show a jump.
- Keep the names and the numbers of the layers: the code finds them by both.

The layers were painted in Krita. The Krita file is not in the repo because of its size (53 MB). To bring in a repainted one, run `python src/from_krita.py <file.kra>`: it replaces the pictures in `art/layers/`. Then build from `unpack`.

To look at single frames of the last stage instead of the whole video, run `python ../src/gpu_final.py f 5 100,200` in `work/`, with `HV=b` and `SHADE=.25` in the environment as [`build.py`](build.py) sets them.

## Art

| File                                                                   | What it is                                                       |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [`layers/`](art/layers)                                                | the painting, 28 lossless layers of 3700×2358, the top one first |
| [`lineart.webp`](art/lineart.webp)                                     | the original line art                                            |
| [`eyes_open.webp`](art/eyes_open.webp)                                 | the open eyes                                                    |
| [`eyes_closed.webp`](art/eyes_closed.webp)                             | the face with closed eyes                                        |
| [`mouth_a.webp`](art/mouth_a.webp), [`mouth_b.webp`](art/mouth_b.webp) | the mouths for the words                                         |
| [`sky.webp`](art/sky.webp)                                             | the stars outside the rim, a tile that repeats sideways          |
| [`rim_right.webp`](art/rim_right.webp)                                 | the hull right of the painting                                   |
| [`clothes_behind_hologram.npz`](art/clothes_behind_hologram.npz)       | the clothes the big hologram covers                              |
