#!/usr/bin/env bash
# Letak logo The Haus Property di sudut kanan atas mana-mana video siap.
# Guna: brand/letak-logo.sh masuk.mp4 keluar.mp4
set -euo pipefail
[ $# -eq 2 ] || { echo "Guna: $0 masuk.mp4 keluar.mp4" >&2; exit 1; }
sini=$(cd "$(dirname "$0")" && pwd)
IFS=, read -r w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$1")
sisi=$(( w < h ? w : h )); saiz=$(( sisi * 156 / 1000 )); tepi=$(( sisi * 20 / 1000 ))
ffmpeg -y -v error -i "$1" -i "$sini/logo-bulat.png" \
  -filter_complex "[1:v]scale=$saiz:$saiz:flags=lanczos[l];[0:v][l]overlay=W-w-$tepi:$tepi,format=yuv420p[v]" \
  -map "[v]" -map 0:a? -c:v libx264 -preset medium -crf 17 -c:a copy -movflags +faststart "$2"
