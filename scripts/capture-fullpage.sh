#!/bin/bash
# VimaShop Stage 3 — full page capture with lazy-image pre-scroll
# Usage: capture-fullpage.sh <viewport> <out.png>
set -e
VIEW="$1"   # e.g. 1920x1080
OUT="$2"

W="${VIEW%x*}"; H="${VIEW#*x}"
agent-browser set viewport "$W" "$H"
agent-browser open http://localhost:3000
agent-browser wait 1500
# scroll through the page to trigger lazy images
agent-browser eval "
(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, h); await new Promise(r => setTimeout(r, 300));
  for (let y = h; y >= 0; y -= 900) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
  window.scrollTo(0, 0);
  await document.fonts.ready;
  return document.body.scrollHeight;
})()
"
agent-browser wait 1200
agent-browser screenshot --full "$OUT"
echo "saved $OUT"
