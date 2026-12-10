#!/bin/sh
# Final render: sh scripts/render_eps.sh 9 10 ...  ->  out/epNN/reel.mp4 (1080x1920, H.264 + AAC, faststart) + out/epNN/poster.jpg
# Needs public/meldi/epNN/mix.wav + src/videos/meldi/tl/epNN.json: run `python -m gskit audio ... && python -m gskit video-sync ...` first.
# Set CHROME to your installed Chrome for GPU (ANGLE) rendering, e.g.
#   macOS:  CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
#   Linux:  CHROME=/usr/bin/google-chrome
cd "$(dirname "$0")/.."
export TMPDIR=${REMOTION_TMP:-$HOME/remotion-tmp}; mkdir -p "$TMPDIR"
BX=""; [ -n "$CHROME" ] && BX="--browser-executable=$CHROME"
for N in "$@"; do
  P=$(printf "%02d" $N); C=Meldi$N; [ "$N" = 1 ] && C=MeldiShort
  [ -f public/meldi/ep$P/mix.wav ] || { echo "ep$P: no public/meldi/ep$P/mix.wav (run gskit audio + video-sync)"; continue; }
  mkdir -p out/ep$P; T0=$(date +%s)
  npx remotion render src/index.ts $C out/ep$P/raw.mp4 --codec h264 --crf 16 --scale 1.3333333333333333 \
    $BX --gl angle --log error > out/ep$P/render.log 2>&1 || { echo "ep$P RENDER FAILED"; tail -20 out/ep$P/render.log; continue; }
  ffmpeg -v error -y -i out/ep$P/raw.mp4 -i public/meldi/ep$P/mix.wav -map 0:v:0 -map 1:a:0 \
    -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/ep$P/reel.mp4
  TS=$(python3 -c "import json;d=json.load(open('src/videos/meldi/tl/ep$P.json'));s=[x for x in d['shots'] if x['s']=='title'][0];print(round(s['t']+s['d']*0.5,2))")
  ffmpeg -v error -y -ss $TS -i out/ep$P/reel.mp4 -frames:v 1 -q:v 2 out/ep$P/poster.jpg
  rm -f out/ep$P/raw.mp4
  echo "ep$P done in $(( $(date +%s) - T0 ))s -> out/ep$P/reel.mp4"
done
