#!/bin/bash
# usage: voice_clean.sh in.wav out.wav  — clarity EQ, denoise, compress, then expander to shorten room tail; static gain to -15 LUFS
PRE="highpass=f=110:poles=2,equalizer=f=200:t=q:w=0.9:g=-7,equalizer=f=420:t=q:w=1.1:g=-4,equalizer=f=900:t=q:w=1.4:g=-1.5,equalizer=f=3000:t=q:w=1.0:g=6,equalizer=f=5500:t=q:w=1.2:g=4,highshelf=f=9000:g=2,afftdn=nf=-28:nr=12:tn=1,acompressor=threshold=-24dB:ratio=3:attack=6:release=70:makeup=4,deesser=i=0.35"
GATE="agate=threshold=0.045:ratio=4:range=0.1:attack=3:release=110:knee=2.5"
ffmpeg -v error -y -i "$1" -af "$PRE,loudnorm=I=-20:TP=-3:LRA=20:linear=true,$GATE" -ar 48000 /tmp/claude-0/s/703554415033/scratchpad/voice/_tmp.wav
I=$(ffmpeg -hide_banner -i /tmp/claude-0/s/703554415033/scratchpad/voice/_tmp.wav -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep "I:" | awk '{print $2}')
G=$(python3 -c "print(-15-($I))")
ffmpeg -v error -y -i /tmp/claude-0/s/703554415033/scratchpad/voice/_tmp.wav -af "volume=${G}dB,alimiter=limit=0.84:attack=3:release=50:level=false" -ar 48000 "$2"
echo "$2 in=$I gain=$G"
