(() => {
  // find the actual opened dropdown panel (visible, contains صفحه نخست)
  const all = Array.from(document.querySelectorAll('body *')).filter(el => {
    const r = el.getBoundingClientRect();
    if (r.width < 100 || r.height < 50) return false;
    return (el.textContent || '').includes('صفحه نخست') && (el.textContent || '').includes('تماس با ما');
  });
  const panels = all.slice(0, 5).map(el => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return { cls: String(el.className).slice(0, 110), tag: el.tagName.toLowerCase(), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, position: cs.position, bg: cs.backgroundColor, borderRadius: cs.borderRadius, boxShadow: cs.boxShadow, top: cs.top, transform: cs.transform, zIndex: cs.zIndex, overflowY: cs.overflowY };
  });
  // innermost panel = last (deepest)
  const panel = panels[panels.length - 1];
  return JSON.stringify({ panelCount: all.length, panels, panel });
})()
