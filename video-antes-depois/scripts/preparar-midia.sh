#!/usr/bin/env bash
# uso: bash scripts/preparar-midia.sh bruto.mov editado.mp4
set -e
cd "$(dirname "$0")/.."
ffmpeg -v error -y -i "$1" -vf "fps=30,scale=720:1280:flags=lanczos" -c:v libx264 -crf 14 -preset veryfast -g 15 -pix_fmt yuv420p -c:a aac -b:a 192k public/bruto.mp4 &
ffmpeg -v error -y -i "$2" -c:v libx264 -crf 14 -preset veryfast -g 15 -pix_fmt yuv420p -c:a aac -b:a 192k public/editado.mp4 &
wait
python3 scripts/sincronizar.py
