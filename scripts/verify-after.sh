#!/bin/bash
# After-images verification: screenshots + geometry at 7 widths.
cd /home/z/my-project
mkdir -p comparisons/after comparisons/geometry

gen_geo() {
cat <<'EOF'
(() => {
  const sel = {
    header: ".page-header", campaign: ".top-banner-section:not(.d-md-none)",
    hero: "#component-335511 .swiper-main-slider", heroImg: "#component-335511 .swiper-slide:first-child .image",
    s00: "#component-STAiO1bzyx .stories-section", s02: "#component-120952",
    s03: "#component-938815 .card", s04: "#component-710525", s05: "#component-580757",
    s06: "#component-982514", s07: "#component-588972", s08: "#component-487291",
    s11: "#component-672837", footer: "footer", bottomNav: ".bottom-navigation-bar",
    firstCard: "#component-938815 .amazing-product--slider .swiper-slide:first-child"
  };
  const out = {};
  for (const [k, s] of Object.entries(sel)) {
    const el = document.querySelector(s);
    if (!el) { out[k] = null; continue; }
    const r = el.getBoundingClientRect();
    out[k] = { x: +(r.x.toFixed(1)), y: +(r.y.toFixed(1)), w: +(r.width.toFixed(1)), h: +(r.height.toFixed(1)) };
  }
  out.sectionTops = [...document.querySelectorAll(".page-content > *")].map(el => {
    const r = el.getBoundingClientRect();
    return { id: el.id || el.className.split(" ")[0] || el.tagName, y: +r.y.toFixed(1), h: +r.height.toFixed(1) };
  });
  out.docH = +document.body.scrollHeight;
  out.scrollW = document.documentElement.scrollWidth;
  out.vw = innerWidth;
  return out;
})()
EOF
}

GEO_SCRIPT=$(gen_geo)

for W in 1440 1024 768 767 440 390 360; do
  H=900
  agent-browser set viewport $W $H > /dev/null
  agent-browser open http://localhost:3000 > /dev/null
  agent-browser wait --load networkidle > /dev/null
  agent-browser eval "window.scrollTo(0, document.body.scrollHeight)" > /dev/null
  sleep 2.5
  agent-browser eval "window.scrollTo(0,0)" > /dev/null
  sleep 1.5
  agent-browser eval "$GEO_SCRIPT" > "comparisons/geometry/after-$W.json" 2>/dev/null
  if [ $W = 1440 ]; then
    agent-browser screenshot --full comparisons/after/desktop-1440-full.png > /dev/null
  fi
  if [ $W = 440 ]; then
    agent-browser set viewport 440 956 > /dev/null
    agent-browser reload > /dev/null
    agent-browser wait --load networkidle > /dev/null
    agent-browser eval "window.scrollTo(0, document.body.scrollHeight)" > /dev/null
    sleep 2.5
    agent-browser eval "window.scrollTo(0,0)" > /dev/null
    sleep 1.5
    agent-browser screenshot --full comparisons/after/mobile-440x956-full.png > /dev/null
    agent-browser set viewport 440 900 > /dev/null
    agent-browser reload > /dev/null
    agent-browser wait --load networkidle > /dev/null
    agent-browser eval "window.scrollTo(0, document.body.scrollHeight)" > /dev/null
    sleep 2
    agent-browser eval "window.scrollTo(0,0)" > /dev/null
    sleep 1
    agent-browser eval "$GEO_SCRIPT" > "comparisons/geometry/after-440.json" 2>/dev/null
  fi
  if [ $W = 360 ]; then
    agent-browser screenshot --full comparisons/after/mobile-360-full.png > /dev/null
  fi
  echo "W=$W verified"
done

python3 <<'PYEOF'
import json

def load(side, w):
    try:
        return json.load(open(f"comparisons/geometry/{side}-{w}.json"))
    except Exception:
        return None

KEYS = ["header", "campaign", "hero", "heroImg", "s00", "s02", "s03", "s04", "s05", "s06", "s07", "s08", "s11", "footer", "bottomNav", "firstCard"]
print(f"{'key':12s} {'width':>5s}  {'before(x,y,w,h)':34s} {'after(x,y,w,h)':34s} {'dMax':>6s}")
issues = 0
for w in [1440, 1024, 768, 767, 440, 390, 360]:
    b, a = load("before", w), load("after", w)
    if not b or not a:
        print(f"MISSING data w={w}")
        issues += 1
        continue
    for k in KEYS:
        bb, aa = b.get(k), a.get(k)
        if bb in (None, {"x":0,"y":0,"w":0,"h":0}) and aa in (None, {"x":0,"y":0,"w":0,"h":0}):
            continue
        if not bb or not aa:
            print(f"{k:12s} {w:5d}  MISSING-OneSide before={bb} after={aa}")
            issues += 1
            continue
        d = max(abs(bb[f]-aa[f]) for f in ("x", "y", "w", "h"))
        if d > 1.0:
            print(f"{k:12s} {w:5d}  {str(bb):34s} {str(aa):34s} {d:6.1f}  <-- DIFF")
            issues += 1
print()
print("total geometry diffs >1px:", issues)
PYEOF