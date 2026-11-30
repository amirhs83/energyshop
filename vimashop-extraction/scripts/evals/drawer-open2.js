(() => {
  const nav = document.querySelector('.navigation-container');
  const det = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { cls: String(el.className).slice(0, 120), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { position: cs.position, backgroundColor: cs.backgroundColor, borderRadius: cs.borderRadius, boxShadow: cs.boxShadow, transition: cs.transition, zIndex: cs.zIndex, top: cs.top, transform: cs.transform, display: cs.display, padding: cs.padding } };
  };
  const links = Array.from(document.querySelectorAll('.navigation-container a, .navigation-container button')).filter(a => a.getBoundingClientRect().width > 0).slice(0, 20).map(a => {
    const r = a.getBoundingClientRect(); const cs = getComputedStyle(a);
    return { text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: a.getAttribute('href'), cls: String(a.className).slice(0, 60), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, fontSize: cs.fontSize, color: cs.color, fontWeight: cs.fontWeight, padding: cs.padding, borderBottom: cs.borderBottom, icon: a.querySelector('i') ? String(a.querySelector('i').className).slice(0, 40) : null };
  });
  const moonEl = document.querySelector('.ri-moon-line');
  const moonBtn = moonEl ? (moonEl.closest('button, a, div') || moonEl) : null;
  return JSON.stringify({ navContainer: det(nav), links, darkModeToggle: moonBtn ? { cls: String(moonBtn.className).slice(0, 80), tag: moonBtn.tagName, rect: (() => { const r = moonBtn.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() } : null, htmlBodyBg: getComputedStyle(document.body).backgroundColor });
})()
