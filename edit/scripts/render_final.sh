#!/bin/bash
S=/tmp/claude-0/s/703554415033/scratchpad
render() { cd $S/projects45/$1 && timeout 5400 npx --prefix $S/hf hyperframes render -q delivery -o $S/final/$1.mp4 > $S/final/$1.log 2>&1; echo "$1 exit $?"; }
(render v1_rare; render v3_bawah; render v5_fakta) &
(render v2_500k; render v4_atas) &
wait
