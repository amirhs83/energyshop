#!/bin/bash
# Compose text-bearing assets via headless browser at exact pixel sizes.
set -e
cd /home/z/my-project
OUT=public/assets/energy
declare -A SIZES=(
  [logo]="660x200"
  [cd]="1440x50"
  [cm]="1440x103"
  [sd]="1440x99"
  [sm]="1200x258"
  [ctl1]="520x280"
  [ctl2]="520x280"
  [ctl3]="520x280"
)
declare -A OUTS=(
  [logo]="logo-temp.png:logo.webp:330x100"
  [cd]="campaign-desktop.png:campaign-desktop.webp:none"
  [cm]="campaign-mobile.png:campaign-mobile.webp:none"
  [sd]="banner-single-desktop.png:banner-single-desktop.webp:none"
  [sm]="banner-single-mobile.png:banner-single-mobile.webp:none"
  [ctl1]="controller-1.png:controller-1.webp:260x140"
  [ctl2]="controller-2.png:controller-2.webp:260x140"
  [ctl3]="controller-3.png:controller-3.webp:260x140"
)
for key in cd cm sd sm ctl1 ctl2 ctl3 logo; do
  WxH=${SIZES[$key]}
  W=${WxH%x*}; H=${WxH#*x}
  spec=${OUTS[$key]}
  raw="${spec%%:*}"; rest="${spec#*:}"
  final="${rest%%:*}"; resize="${rest#*:}"
  agent-browser set viewport $W $H > /dev/null
  agent-browser open "http://localhost:3000/compose.html?c=$key" > /dev/null
  sleep 1.2
  agent-browser screenshot "$OUT/$raw" > /dev/null
  if [ "$resize" = "none" ]; then
    ffmpeg -y -loglevel error -i "$OUT/$raw" -c:v libwebp -q:v 88 "$OUT/$final"
  else
    ffmpeg -y -loglevel error -i "$OUT/$raw" -vf "scale=${resize}:flags=lanczos" -c:v libwebp -q:v 88 "$OUT/$final"
  fi
  echo "composed: $final"
done
# favicon 32x32 + 180 apple touch from the GE mark
agent-browser set viewport 32 32 > /dev/null
agent-browser open "http://localhost:3000/favicon-render.html" > /dev/null
sleep 1
agent-browser screenshot "$OUT/favicon-32.png" > /dev/null
agent-browser set viewport 180 180 > /dev/null
sleep 0.5
agent-browser screenshot "$OUT/apple-touch-icon.png" > /dev/null
echo "favicon done"
ls -la $OUT/*.webp $OUT/favicon-32.png 2>/dev/null | awk '{print $9, $5}'