/* Geometry baseline — key element rects via getBoundingClientRect.
 * Usage (in browser console or agent-browser eval):
 *   agent-browser eval "JSON.stringify(eval(await (await fetch('/scripts...')).text()))"  -- not practical.
 * Instead: the file content is a single expression string, executed via agent-browser eval "$(cat ...)".
 */
(() => {
  const sel = {
    header: ".page-header",
    campaign: ".top-banner-section:not(.d-md-none)",
    hero: "#component-335511 .swiper-main-slider",
    heroImg: "#component-335511 .swiper-slide:first-child .image",
    sidePanel: "#component-335511 .sm-product-list, #component-335511 [class*=sm-product]",
    s00: "#component-STAiO1bzyx .stories-section",
    s02: "#component-120952",
    s03: "#component-938815 .card",
    s04: "#component-710525",
    s05: "#component-580757",
    s06: "#component-982514",
    s07: "#component-588972",
    s08: "#component-487291",
    s11: "#component-672837",
    s15: "[id*=blog], #component-672837 ~ *",
    footer: "footer",
    bottomNav: ".bottom-navigation-bar",
    firstCard: "#component-938815 .amazing-product--slider .swiper-slide:first-child [class*=product-card], #component-938815 .amazing-product--slider .swiper-slide:first-child",
  };
  const out = {};
  for (const [k, s] of Object.entries(sel)) {
    const el = document.querySelector(s);
    if (!el) { out[k] = null; continue; }
    const r = el.getBoundingClientRect();
    out[k] = { x: +(r.x.toFixed(1)), y: +(r.y.toFixed(1)), w: +(r.width.toFixed(1)), h: +(r.height.toFixed(1)) };
  }
  // all section tops in order
  out.sectionTops = [...document.querySelectorAll(".page-content > *")].map(el => {
    const r = el.getBoundingClientRect();
    return { id: el.id || el.className.split(" ")[0] || el.tagName, y: +r.y.toFixed(1), h: +r.height.toFixed(1) };
  });
  out.docH = +document.body.scrollHeight;
  out.scrollW = document.documentElement.scrollWidth;
  out.vw = innerWidth;
  return out;
})()
