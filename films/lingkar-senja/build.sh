#!/bin/sh
set -e
cd "$(dirname "$0")"
FPS=${FPS:-12}
npm install --no-audit --no-fund
FPS=$FPS node render.mjs
python3 audio.py
ffmpeg -y -v error -i out/silent.mp4 -i out/mix.wav -c:v copy -c:a aac -b:a 160k \
  -af loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89 -shortest out/lingkar-senja.mp4
ffmpeg -y -v error -i out/lingkar-senja.mp4 -vf "fps=1/2,scale=320:180,tile=4x4" -frames:v 1 out/contact.jpg
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 out/lingkar-senja.mp4
