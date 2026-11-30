(() => {
  const out = [];
  document.querySelectorAll('.banner-middle-2th, .banner-middle-1th, .top-banner-section, [class*="banner"]').forEach(b => {
    const r = b.getBoundingClientRect();
    if (r.width === 0 || out.some(o => o.el === b)) return;
    const children = Array.from(b.querySelectorAll('img, a')).slice(0, 10).map(x => {
      const cr = x.getBoundingClientRect();
      return { tag: x.tagName.toLowerCase(), src: x.tagName === 'IMG' ? (x.currentSrc || x.src) : null, href: x.getAttribute('href'), w: +cr.width.toFixed(1), h: +cr.height.toFixed(1), natural: x.tagName === 'IMG' ? { w: x.naturalWidth, h: x.naturalHeight } : null, cls: String(x.className).slice(0, 60), alt: x.tagName === 'IMG' ? x.alt : null };
    });
    out.push({ el: b, cls: String(b.className).slice(0, 90), rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, children });
  });
  return JSON.stringify(out.map(({ el, ...rest }) => rest));
})()
