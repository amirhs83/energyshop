(() => {
  const bottomNav = document.querySelector('.bottom-navigation-bar');
  const det = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { cls: String(el.className).slice(0, 120), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { position: cs.position, bottom: cs.bottom, backgroundColor: cs.backgroundColor, boxShadow: cs.boxShadow, zIndex: cs.zIndex, display: cs.display, justifyContent: cs.justifyContent, padding: cs.padding } };
  };
  const items = bottomNav ? Array.from(bottomNav.querySelectorAll('a, button, div')).slice(0, 12).map(el => {
    const r = el.getBoundingClientRect();
    const icon = el.querySelector('i, svg');
    const label = Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    return {
      tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 80), text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), label, href: el.getAttribute ? el.getAttribute('href') : null,
      icon: icon ? (icon.tagName === 'I' ? String(icon.className) : 'svg') : null,
      rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      fontSize: getComputedStyle(el).fontSize,
      activeCls: /active|current/.test(String(el.className)) ? 'yes' : 'no',
    };
  }) : [];
  return JSON.stringify({ bottomNav: det(bottomNav), items });
})()
