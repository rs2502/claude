#!/bin/bash
# Kompletter Render: Wolf-Bilder -> Remotion (WolfFull) -> Ton aus dem fertigen Reel. Projekt: /root/claude-video-effects
# Voraussetzung: wolf-src/{index.tsx,WolfFull.tsx,fonts.ts,full-words.json}, public/{bg-v2.jpg,logo-white.png,spine-v2.png,fonts}
set -e; cd "$(dirname "$0")"; D=$(pwd)/..; P=/root/claude-video-effects
[ "$1" = nur-reel ] || node wolf-render.js $P/public/wolf
cd $P; npx remotion render wolf-src/index.tsx WolfFull $P/wolf-stumm.mp4 --muted --concurrency=4 --crf=17 --jpeg-quality=95 --browser-executable=/opt/pw-browsers/chromium --timeout=180000 --log=error
ffmpeg -v error -y -i wolf-stumm.mp4 -i $D/output/12_ruecken-lws_dunkel.mp4 -map 0:v -map 1:a -c copy -movflags +faststart $D/output/12_ruecken-lws_wolf.mp4
echo FERTIG
