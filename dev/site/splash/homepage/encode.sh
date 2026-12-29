#!/bin/bash
# ../work64/see.mkv -> the homepage's videos and first pictures in docs/assets/video
# encode.sh master first, then wide (music-wide), cut (music: the artwork itself, for upright windows), small (music-small: phones) and posters, which can run beside each other
set -e
cd "$(dirname "$0")"; W=../work64; M=$W/homepage.mp4; O=../../../../docs/assets/video; C=crop=1776:1178:464:0
# 1920 frames at 31.25 a second are 61.44 s, 32 bars of the music
[ "$1" = master ] && exec ffmpeg -v error -y -r 31.25 -i $W/see.mkv -an -c:v libx264 -crf 13 -preset veryfast -pix_fmt yuv420p -r 31.25 $M
T=$(mktemp -d "$W/tmp.XXXX"); trap 'rm -r "$T"' EXIT
av1(){
  for i in 0 1 2 3; do
    ffmpeg -v error -y -ss $(python -c "print(max(0,$i*15.36-.016))") -i $M -frames:v 480 -an -vf "$2" -c:v libaom-av1 -cpu-used 5 -row-mt 1 -threads 4 -tiles 2x1 -b:v 0 -crf 36 -g 360 -pix_fmt yuv420p "$T/$i.webm" &
    echo "file '$i.webm'" >> "$T/l.txt"
  done; wait
  # a frame is exactly 32 ms; without this every join adds 16
  ffmpeg -v error -y -f concat -i "$T/l.txt" -c copy -bsf:v "setts=pts=N*32:dts=N*32:duration=32:time_base=1/1000" $O/$1.webm
}
case $1 in
  wide) av1 music-wide null;;
  cut) av1 music $C;;
  small) av1 music-small $C,scale=-2:720:flags=lanczos;;
  posters) ffmpeg -v error -y -i $M -frames:v 1 "$T/p.png"; python -c "
import sys; from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB'); o=sys.argv[2]
i.save(o+'/poster-music-wide.webp',quality=80,method=6); i.crop((464,0,2240,1178)).save(o+'/poster-music.webp',quality=80,method=6)" "$T/p.png" $O;;
  *) echo 'encode.sh master | wide | cut | small | posters'; exit 1;;
esac
