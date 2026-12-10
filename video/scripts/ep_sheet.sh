#!/bin/sh
# contact sheet of an episode: sh scripts/ep_sheet.sh N "f1,f2,..."  -> out/check/epN_sheet.jpg
N=$1; F=$2; export REMOTION_TMP=${REMOTION_TMP:-$HOME/remotion-tmp}
C=MeldiShort; [ "$N" != 1 ] && C=Meldi$N
mkdir -p out/check/ep$N
COMP=$C node scripts/stills.mjs out/check/ep$N/f 1>/dev/null "$F" 0.5 2>&1 | grep -iv "^still" | grep -v "^\s*at " | head -20
ARGS=""; i=0; for f in $(echo $F | tr , ' '); do ARGS="$ARGS -i out/check/ep$N/f$f.jpg"; i=$((i+1)); done
COLS=5; ROWS=$(( (i + COLS - 1) / COLS ))
LAY=""; for k in $(seq 0 $((i-1))); do LAY="$LAY|$(( (k % COLS) * 270 ))_$(( (k / COLS) * 480 ))"; done
FIL=""; for k in $(seq 0 $((i-1))); do FIL="$FIL[$k]scale=270:480,drawtext=text='$(echo $F | cut -d, -f$((k+1)))':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v$k];"; done
IN=""; for k in $(seq 0 $((i-1))); do IN="$IN[v$k]"; done
ffmpeg -v error -y $ARGS -filter_complex "${FIL}${IN}xstack=inputs=$i:layout=${LAY#|}:fill=black" out/check/ep${N}_sheet.jpg
echo out/check/ep${N}_sheet.jpg
