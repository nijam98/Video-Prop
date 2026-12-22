#!/usr/bin/env bash
# finalize.sh <hyperframes render> <out.mp4> [width|copy] [maxrate]   -> H.264 + AAC at -14 LUFS / -1.5 dBTP
set -euo pipefail
in="$1"; out="$2"; w="${3:-1080}"; mr="${4:-14M}"
st=$(ffmpeg -hide_banner -nostats -i "$in" -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$st" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ln="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"
if [ "$w" = copy ]; then   # keep the rendered picture untouched, only level the sound
  ffmpeg -hide_banner -v error -y -i "$in" -c:v copy -af "$ln,aresample=48000,alimiter=limit=0.7:level=false" -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$out"; exit
fi
ffmpeg -hide_banner -v error -y -i "$in" -vf "scale=$w:-2:flags=lanczos,format=yuv420p" -c:v libx264 -preset medium -crf 19 -maxrate "$mr" -bufsize 28M \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -af "$ln,aresample=48000,alimiter=limit=0.7:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$out"
