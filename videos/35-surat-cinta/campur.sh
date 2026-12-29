#!/bin/sh
# Campur suara + muzik (muzik merendah bila suara bercakap) -> out/mix.wav
ffmpeg -v error -y -i audio/suara.mp3 -i audio/muzik.mp3 -filter_complex "[0:a]highpass=f=75,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=160:makeup=2,aresample=44100,pan=stereo|c0=c0|c1=c0,apad,atrim=0:57,asplit[v][k];[1:a]atrim=0:57,volume=0.42,afade=t=in:d=0.6,afade=t=out:st=54.8:d=2.2[m];[m][k]sidechaincompress=threshold=0.05:ratio=3:attack=60:release=500[d];[v][d]amix=2:normalize=0,loudnorm=I=-14:TP=-2:LRA=11,aresample=44100" out/mix.wav
