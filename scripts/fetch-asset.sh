#!/bin/bash
# Downloads a reference asset solving the _dgjsc cookie challenge.
# Usage: fetch-asset.sh <url> <dest>
set -e
URL="$1"
DEST="$2"
JAR="$(mktemp)"
# step 1: hit homepage to receive challenge cookie
curl -s -c "$JAR" -o /dev/null "https://car.vimascript.ir/" --max-time 20
# step 2: download asset with cookie
CODE=$(curl -s -b "$JAR" -c "$JAR" -o "$DEST" -w "%{http_code}" "$URL" --max-time 30)
SIZE=$(stat -c %s "$DEST" 2>/dev/null || echo 0)
# validate: must not be HTML challenge
if file "$DEST" | grep -qi "HTML\|ASCII"; then
  # step 3: one more retry after cookie settle
  curl -s -b "$JAR" -c "$JAR" -o "$DEST" "$URL" --max-time 30
  SIZE=$(stat -c %s "$DEST" 2>/dev/null || echo 0)
fi
if file "$DEST" | grep -qi "HTML\|ASCII"; then
  echo "FAILED: $URL -> still challenge page ($SIZE bytes)"
  rm -f "$DEST" "$JAR"
  exit 1
fi
echo "OK: $CODE $SIZE bytes -> $DEST"
rm -f "$JAR"
