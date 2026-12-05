#!/usr/bin/env bash
# Assembles FORBIDDEN FRUIT S01E02 from 8 Higgsfield clips into one vertical 1080x1920 video.
set -euo pipefail
cd "$(dirname "$0")"
F=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
FS=/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf
mkdir -p build
NORM="scale=-2:1920:flags=lanczos,crop=1080:1920,fps=24,format=yuv420p,setsar=1"
for n in 1 2 3 4 5 6 7 8; do
  ffmpeg -v error -y -i clips/scene$n.mp4 -vf "$NORM" -af "aresample=48000,aformat=channel_layouts=stereo" \
    -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k build/s$n.mp4
done
ffmpeg -v error -y -f lavfi -i color=c=black:s=1080x1920:r=24:d=2 -f lavfi -i anullsrc=r=48000:cl=stereo -t 2 \
  -vf "drawtext=fontfile=$FS:text='FORBIDDEN FRUIT':fontcolor=0xd4af37:fontsize=84:x=(w-tw)/2:y=760,\
drawtext=fontfile=$F:text='EPISODE 3 - BLOODLINES':fontcolor=white:fontsize=56:x=(w-tw)/2:y=900,\
drawtext=fontfile=$FS:text='JUICY':fontcolor=0xe0303a:fontsize=110:x=(w-tw)/2:y=1080,format=yuv420p" \
  -c:v libx264 -crf 18 -c:a aac -b:a 192k -shortest build/end.mp4
printf "file 's%d.mp4'\n" 1 2 3 4 5 6 7 8 > build/list.txt
echo "file 'end.mp4'" >> build/list.txt
ffmpeg -v error -y -f concat -safe 0 -i build/list.txt -af "loudnorm=I=-14:TP=-1.5:LRA=11" \
  -c:v libx264 -crf 21 -preset medium -c:a aac -b:a 192k -movflags +faststart \
  FORBIDDEN_FRUIT_S01E02_Ashes.mp4
echo "Done: FORBIDDEN_FRUIT_S01E02_Ashes.mp4"
