(() => {
  const f = document.querySelector('footer');
  if (!f) return JSON.stringify(null);
  const r = f.getBoundingClientRect();
  const links = Array.from(f.querySelectorAll('a')).slice(0, 60).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60), href: a.getAttribute('href') }));
  const imgs = Array.from(f.querySelectorAll('img')).map(img => ({ src: img.currentSrc || img.src, alt: img.alt, w: +img.getBoundingClientRect().width.toFixed(1), h: +img.getBoundingClientRect().height.toFixed(1), natural: { w: img.naturalWidth, h: img.naturalHeight } }));
  const cols = Array.from(f.children).map(c => {
    const cs = getComputedStyle(c); const cr = c.getBoundingClientRect();
    return { cls: String(c.className).slice(0, 80), rect: { w: +cr.width.toFixed(1), h: +cr.height.toFixed(1) }, bg: cs.backgroundColor };
  });
  return JSON.stringify({
    cls: String(f.className).slice(0, 120),
    rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1), y: +(r.y + window.scrollY).toFixed(1) },
    backgroundColor: getComputedStyle(f).backgroundColor,
    color: getComputedStyle(f).color,
    paddingTop: getComputedStyle(f).paddingTop, paddingBottom: getComputedStyle(f).paddingBottom,
    cols,
    headings: Array.from(f.querySelectorAll('h3, h4, h5, [class*="title"]')).slice(0, 12).map(h => ({ text: (h.textContent || '').trim().slice(0, 60), fontSize: getComputedStyle(h).fontSize, fontWeight: getComputedStyle(h).fontWeight, color: getComputedStyle(h).color })),
    links, imgs,
    socialIcons: Array.from(f.querySelectorAll('a[href*="instagram"], a[href*="telegram"], a[href*="whatsapp"], a[href*="aparat"], a[href*="linkedin"], a[href*="twitter"], a[href*="youtube"], a[href*="eitaa"]')).map(a => ({ href: a.getAttribute('href'), cls: String(a.className).slice(0, 80) })),
    text: (f.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 1000),
  });
})()
