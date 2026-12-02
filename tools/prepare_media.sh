#!/usr/bin/env bash
# Link the prepared source clip into every project as assets/footage.mp4.
# Source prep (done once): HEVC .mov -> 1080x1920 H.264, keyframe every 0.5s,
# voice cleaned (80 Hz high-pass, light denoise) and loudness-normalised to -16 LUFS.
#   ffmpeg -i raw.mov -vf "scale=1080:1920:flags=lanczos,format=yuv420p" -c:v libx264 -crf 18 -g 15 \
#     -af "highpass=f=80,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 master.mp4
# Source is iPhone HLG; pixels kept as-is and re-tagged BT.709 so renders stay SDR H.264:
#   ffmpeg -i master.mp4 -c copy -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1 out.mp4
set -euo pipefail
SRC="${1:?path to master.mp4}"
cd "$(dirname "$0")/.."
for d in videos/*/ posters/*/; do
  [ -d "$d/assets" ] || mkdir -p "$d/assets"
  ln -f "$SRC" "$d/assets/footage.mp4" 2>/dev/null || cp "$SRC" "$d/assets/footage.mp4"
done
