#!/bin/bash
# everything from the painting to the homepage's files in docs/assets/video, see README.md. About 1.5 hours and 60 GB. PY sets another Python than .venv's.
set -e; cd "$(dirname "$0")/.."; H=$PWD; O=$(cd ../../../docs/assets/video; pwd); PY=${PY:-$H/.venv/Scripts/python}
export LOOP=64 HV=b SHADE=.25
all(){ for q in "$@"; do wait $q; done; }
PARTS="0 240 480 720 960 1200 1440 1680"
link(){ [ -d $2 ] || cp -al $1 $2; (cd $2; rm -rf clean* final* splash* see* wide* web* enc "${@:3}"); }      # a second build folder that shares what the two have in common
# 1. the picture (phone and tablet), and once more with the wall half as bright, for the stars behind it
$PY build.py unpack prepare parts hair head frames clean final
link work64 half64 base preb; CRF=6 $PY build.py --half frames clean final
# 2. the wide one: the same without the fourth string, which long_string.py draws whole
for k in work half; do link ${k}64 ${k}64w; done
export OFF=s4; WORKDIR=work64w $PY build.py clean final; WORKDIR=half64w CRF=6 $PY build.py --half clean final; unset OFF
# 3. the see-through wall
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
wall(){ cd "$H/$1"; p=(); for k in $PARTS; do $PY ../src/$2_wall.py seg $k 240 & p+=($!); done; all "${p[@]}"; for k in $PARTS; do echo "file '$2_$k.mkv'"; done > $2.txt; ffmpeg -y -v error -f concat -i $2.txt -c copy $2.mkv; cd "$H"; }
HALF=../half64 wall work64 see; HALF=../half64w wall work64w wide
# 4. the page's videos and first pictures; played at 31.25 frames a second they last 61.44 s, 32 bars of the music
mkdir -p work64/enc
av1(){ p=(); for i in 0 1 2 3; do ffmpeg -v error -y -ss $((i*16)) -i $2 -frames:v 480 -an -vf "$3" -c:v libaom-av1 -cpu-used 6 -row-mt 1 -threads 3 -tiles 2x1 -b:v 0 -crf 36 -g 360 -pix_fmt yuv420p work64/enc/$1_$i.webm & p+=($!); done; all "${p[@]}"
 for i in 0 1 2 3; do echo "file '$1_$i.webm'"; done > work64/enc/$1.txt; ffmpeg -v error -y -f concat -i work64/enc/$1.txt -c copy -bsf:v "setts=pts=N*32:dts=N*32:duration=32:time_base=1/1000" "$O/$1.webm"; }
C=crop=1788:1178:60:0
av1 music-small work64/see.mkv $C,scale=1092:720:flags=lanczos; av1 music work64/see.mkv $C; av1 music-wide work64w/wide.mkv null
ffmpeg -v error -y -i work64/see.mkv -frames:v 1 -vf $C -c:v libwebp -quality 80 "$O/poster-music.webp"; ffmpeg -v error -y -i work64w/wide.mkv -frames:v 1 -c:v libwebp -quality 80 "$O/poster-music-wide.webp"
$PY homepage/edge.py "$O"
