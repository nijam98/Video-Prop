#!/bin/bash
# helaian.sh <v>: gambar semakan satu video -> /tmp/h/vNN-*.jpg
cd "$(dirname "$0")"; rm -rf /tmp/h/v$1*; mkdir -p /tmp/h; node render.js $1 semak /tmp/h/v$1 && ffmpeg -y -v error -i /tmp/h/v$1/f%03d.png -vf "crop=iw:ih*0.86:0:0,scale=250:-1,tile=8x3:padding=6" /tmp/h/v$1-%d.jpg; ls /tmp/h/v$1-*.jpg
