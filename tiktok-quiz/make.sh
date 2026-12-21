#!/bin/bash
# npm install && ./make.sh   (edit quiz.json for a new episode)
set -e; cd "$(dirname "$0")"; mkdir -p build out
node tts.mjs; node timeline.mjs
python3 audio.py & A=$!
node render.mjs; wait $A
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "out/${1:-quiz-01}.mp4"
