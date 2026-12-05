#!/bin/bash
# Resumable generator: reruns until every raw asset exists.
cd /home/z/my-project
TOTAL=$(bun -e 'import {ASSETS} from "./scripts/energy-assets-manifest"; console.log(ASSETS.length)' 2>/dev/null | tail -1)
while true; do
  HAVE=$(ls public/assets/_raw/*.png 2>/dev/null | wc -l)
  if [ "$HAVE" -ge "$TOTAL" ] 2>/dev/null; then
    echo "ALL RAW DONE ($HAVE/$TOTAL)" >> energy-gen.log
    bun scripts/generate-energy-assets.ts --post-only >> /dev/null 2>&1
    break
  fi
  echo "LOOP: have=$HAVE total=$TOTAL, running gen" >> energy-gen.log
  bun scripts/generate-energy-assets.ts >> /dev/null 2>&1
  sleep 60
done
