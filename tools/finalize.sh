#!/usr/bin/env bash
# Turn a 1080x1920 HyperFrames master into the light 720x1280 delivery file.
#   tools/finalize.sh renders/master/footage-1-rare-1080.mp4 renders/final/footage-1-rare-720p.mp4
# - lanczos downscale to 720x1280, 30 fps
# - two-pass loudnorm to -14 LUFS / -1.5 dBTP (TikTok / Reels level)
# - H.264 High, CRF 25 capped at 1.6 Mb/s, AAC 128k, faststart for quick playback
set -euo pipefail
in="$1"; out="$2"
stats=$(ffmpeg -hide_banner -nostats -i "$in" -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$stats" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ln="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true"
ffmpeg -hide_banner -v error -y -i "$in" \
  -vf "scale=720:1280:flags=lanczos,format=yuv420p" -r 30 \
  -c:v libx264 -preset slow -profile:v high -level 4.0 -crf 25 -maxrate 1600k -bufsize 3200k -g 60 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -af "$ln,aresample=48000,alimiter=limit=0.82:level=false:attack=2:release=60" -c:a aac -b:a 128k -ar 48000 \
  -movflags +faststart "$out"
