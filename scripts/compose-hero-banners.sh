#!/bin/bash
# Final banner composition: crops AI banners + composes Persian titles.
set -e
cd /home/z/my-project
RAW=public/assets/_raw
POST=public/assets/_post
OUT=public/assets/energy
mkdir -p $POST

# 1) crop raw 1440x736 → exact reference ratios
for n in banner-hero1-solar banner-hero2-backup banner-hero3-climate; do
  [ -f "$RAW/$n.png" ] && ffmpeg -y -loglevel error -i "$RAW/$n.png" -vf "crop=1440:300:0:218" "$POST/$n.png" && echo "crop hero: $n"
done
for n in banner-double1-generator banner-double2-pump; do
  [ -f "$RAW/$n.png" ] && ffmpeg -y -loglevel error -i "$RAW/$n.png" -vf "crop=1440:478:0:129" -vf "crop=1440:478:0:129,scale=1024:340:flags=lanczos" "$POST/$n.png" && echo "crop double: $n"
done

# 2) compose text via browser at exact sizes
declare -A SIZES=(
  [hero1]="1440x300" [hero2]="1440x300" [hero3]="1440x300"
  [double1]="1024x340" [double2]="1024x340"
)
declare -A FINAL=(
  [hero1]="banner-hero1-solar.webp" [hero2]="banner-hero2-backup.webp" [hero3]="banner-hero3-climate.webp"
  [double1]="banner-double1-generator.webp" [double2]="banner-double2-pump.webp"
)
for key in hero1 hero2 hero3 double1 double2; do
  postfile=""
  case $key in
    hero1) postfile="$POST/banner-hero1-solar.png";;
    hero2) postfile="$POST/banner-hero2-backup.png";;
    hero3) postfile="$POST/banner-hero3-climate.png";;
    double1) if [ -f "$POST/banner-double1-generator-v2.png" ]; then postfile="$POST/banner-double1-generator-v2.png"; else postfile="$POST/banner-double1-generator.png"; fi;;
    double2) postfile="$POST/banner-double2-pump.png";;
  esac
  if [ ! -f "$postfile" ]; then echo "skip compose (no post): $key"; continue; fi
  WxH=${SIZES[$key]}; W=${WxH%x*}; H=${WxH#*x}
  agent-browser set viewport $W $H > /dev/null
  agent-browser open "http://localhost:3000/compose2.html?c=$key" > /dev/null
  sleep 1.4
  agent-browser screenshot "$POST/$key-composed.png" > /dev/null
  ffmpeg -y -loglevel error -i "$POST/$key-composed.png" -c:v libwebp -q:v 82 "$OUT/${FINAL[$key]}"
  echo "composed: ${FINAL[$key]}"
done
ls -la $OUT/banner-*.webp | awk '{print $9, $5}'