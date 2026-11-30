(() => {
  const all = Array.from(document.querySelectorAll('body *')).filter(el => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return cs.position === 'fixed' && r.width > 50 && r.height > 100 && r.x < window.innerWidth;
  }).slice(0, 20).map(el => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return { cls: String(el.className).slice(0, 100), tag: el.tagName.toLowerCase(), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, position: cs.position, transform: cs.transform, transition: cs.transition, backgroundColor: cs.backgroundColor, zIndex: cs.zIndex, overflowY: cs.overflowY };
  });
  const menuLinks = Array.from(document.querySelectorAll('.navigation-container a, [class*="menu"] a, .offcanvas a')).filter(a => a.getBoundingClientRect().width > 0).slice(0, 30).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: a.getAttribute('href'), cls: String(a.className).slice(0, 50), fontSize: getComputedStyle(a).fontSize, color: getComputedStyle(a).color }));
  const overlay = document.querySelector('.drawer-overlay, [class*="overlay"], [class*="backdrop"]');
  return JSON.stringify({ fixedPanels: all, menuLinks: menuLinks.slice(0, 25), overlay: overlay ? { cls: String(overlay.className).slice(0, 60), opacity: getComputedStyle(overlay).opacity, bg: getComputedStyle(overlay).backgroundColor } : null, bodyOverflow: getComputedStyle(document.body).overflow });
})()
