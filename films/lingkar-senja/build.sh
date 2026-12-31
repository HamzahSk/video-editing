#!/bin/sh
set -e
cd "$(dirname "$0")"
FPS=${FPS:-12}
npm install --no-audit --no-fund
FPS=$FPS node render.mjs
python3 audio.py
# two-pass loudnorm to -14 LUFS / -1.5 dBTP (single pass landed at -16.8 LUFS)
MEAS=$(ffmpeg -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,$p')
eval "$(printf '%s' "$MEAS" | python3 -c '
import json,sys
m=json.JSONDecoder().raw_decode(sys.stdin.read())[0]
print("MI=%s; MTP=%s; MLRA=%s; MT=%s; OFF=%s"%(m["input_i"],m["input_tp"],m["input_lra"],m["input_thresh"],m["target_offset"]))')"
ffmpeg -y -v error -i out/silent.mp4 -i out/mix.wav -c:v copy -c:a aac -b:a 160k \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$MI:measured_TP=$MTP:measured_LRA=$MLRA:measured_thresh=$MT:offset=$OFF:linear=true,aresample=48000,alimiter=limit=0.75:level=false" \
  -shortest out/lingkar-senja.mp4
ffmpeg -y -v error -i out/lingkar-senja.mp4 -vf "fps=1/2,scale=320:180,tile=4x4" -frames:v 1 out/contact.jpg
# 6 key frames for Riko/Kire visual critique: opening, polaroid trio, busiest chat,
# journey, title collage result, closing markas; plus thumbnail strip underneath
for spec in "2.4 f1" "10.6 f2" "17.2 f3" "20.8 f4" "25.6 f5" "30.8 f6"; do
  set -- $spec
  ffmpeg -y -v error -ss $1 -i out/lingkar-senja.mp4 -frames:v 1 -vf scale=640:360 out/$2.jpg
  ffmpeg -y -v error -ss $1 -i out/lingkar-senja.mp4 -frames:v 1 -vf scale=160:90 out/$2t.jpg
done
ffmpeg -y -v error -i out/f1.jpg -i out/f2.jpg -i out/f3.jpg -i out/f4.jpg -i out/f5.jpg -i out/f6.jpg \
  -filter_complex "[0][1][2]hstack=3[top];[3][4][5]hstack=3[bot];[top][bot]vstack" out/contact6-main.jpg
ffmpeg -y -v error -i out/f1t.jpg -i out/f2t.jpg -i out/f3t.jpg -i out/f4t.jpg -i out/f5t.jpg -i out/f6t.jpg \
  -filter_complex "[0][1][2][3][4][5]hstack=6" out/contact6-thumbs.jpg
ffmpeg -y -v error -i out/contact6-main.jpg -i out/contact6-thumbs.jpg \
  -filter_complex "[1]scale=1920:108[t];[0][t]vstack" out/contact6.jpg
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 out/lingkar-senja.mp4
ffmpeg -i out/lingkar-senja.mp4 -af loudnorm=print_format=json -f null - 2>&1 | sed -n '/^{/,$p'
