#!/usr/bin/env bash
# Assembles FORBIDDEN FRUIT S01E01 from the 8 Higgsfield clips into one vertical 1080x1920 video.
# Usage: bash assemble.sh   (requires ffmpeg; run from this folder)
set -euo pipefail
cd "$(dirname "$0")"
F=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
FS=/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf
mkdir -p build
NORM="scale=-2:1920:flags=lanczos,crop=1080:1920,fps=24,format=yuv420p,setsar=1"

for n in 1 2 3 4 5 6 7; do
  ffmpeg -v error -y -i clips/scene$n.mp4 -vf "$NORM" -af "aresample=48000,aformat=channel_layouts=stereo" \
    -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k build/s$n.mp4
done

# Scene 8: phone message added in post (AI never renders it), shown 1.6s-5.6s.
printf "UNKNOWN NUMBER" > build/t0.txt
printf "Don't marry him." > build/t1.txt
printf "Ask Pineapple what really" > build/t2.txt
printf "happened to your mother." > build/t3.txt
E="enable=between(t\\,1.6\\,5.6)"
MSG="drawbox=x=90:y=640:w=900:h=330:color=black@0.78:t=fill:$E,\
drawtext=fontfile=$F:textfile=build/t0.txt:fontcolor=0xff5a5a:fontsize=40:x=140:y=680:$E,\
drawtext=fontfile=$F:textfile=build/t1.txt:fontcolor=white:fontsize=54:x=140:y=750:$E,\
drawtext=fontfile=$F:textfile=build/t2.txt:fontcolor=white:fontsize=46:x=140:y=830:$E,\
drawtext=fontfile=$F:textfile=build/t3.txt:fontcolor=white:fontsize=46:x=140:y=890:$E"
ffmpeg -v error -y -i clips/scene8.mp4 -vf "$NORM,$MSG" -af "aresample=48000,aformat=channel_layouts=stereo" \
  -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k build/s8.mp4

# End card (2s, black): next episode + brand.
ffmpeg -v error -y -f lavfi -i color=c=black:s=1080x1920:r=24:d=2 -f lavfi -i anullsrc=r=48000:cl=stereo -t 2 \
  -vf "drawtext=fontfile=$FS:text='FORBIDDEN FRUIT':fontcolor=0xd4af37:fontsize=84:x=(w-tw)/2:y=760,\
drawtext=fontfile=$F:text='EPISODE 2 - ASHES':fontcolor=white:fontsize=56:x=(w-tw)/2:y=900,\
drawtext=fontfile=$FS:text='JUICY':fontcolor=0xe0303a:fontsize=110:x=(w-tw)/2:y=1080,format=yuv420p" \
  -c:v libx264 -crf 18 -c:a aac -b:a 192k -shortest build/end.mp4

printf "file 's%d.mp4'\n" 1 2 3 4 5 6 7 8 > build/list.txt
echo "file 'end.mp4'" >> build/list.txt
ffmpeg -v error -y -f concat -safe 0 -i build/list.txt -af "loudnorm=I=-14:TP=-1.5:LRA=11" \
  -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -movflags +faststart \
  FORBIDDEN_FRUIT_S01E01_Engaged_to_a_Lie.mp4
echo "Done: FORBIDDEN_FRUIT_S01E01_Engaged_to_a_Lie.mp4"
