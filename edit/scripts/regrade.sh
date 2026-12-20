#!/bin/bash
S=/tmp/claude-0/s/703554415033/scratchpad
G="zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:param=0.3:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=gamma=0.97:contrast=1.08:saturation=1.12,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5"
ENC="-c:v libx264 -crf 16 -preset medium -g 15 -pix_fmt yuv420p -an -movflags +faststart"
cd $S
( ffmpeg -v error -y -i src/v1.mov -vf "$G,fps=30" $ENC assets_hq/v1p.mp4; echo v1p $? ) &
( ffmpeg -v error -y -i src/v2.mov -vf "$G,fps=30" $ENC assets_hq/v2p.mp4; echo v2p $? ) &
( ffmpeg -v error -y -ss 0 -t 4.0 -i src/v1.mov -vf "$G,setpts=(PTS-STARTPTS)/0.455,fps=30" $ENC assets_hq/slow_a.mp4; echo slow_a $?
  ffmpeg -v error -y -ss 11.65 -t 2.45 -i src/v1.mov -vf "$G,setpts=(PTS-STARTPTS)/0.6,fps=30" $ENC assets_hq/slow_b.mp4; echo slow_b $? ) &
wait
