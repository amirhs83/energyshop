(() => {
  const panels = Array.from(document.querySelectorAll('.dropdown-menu, [class*="mega"], [class*="archive"]')).filter(el => el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility !== 'hidden').map(el => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    const links = Array.from(el.querySelectorAll('a')).slice(0, 40).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50), href: a.getAttribute('href'), fontSize: getComputedStyle(a).fontSize, color: getComputedStyle(a).color }));
    const columns = Array.from(el.children).slice(0, 8).map(c => ({ cls: String(c.className).slice(0, 60), w: +c.getBoundingClientRect().width.toFixed(1) }));
    return { cls: String(el.className).slice(0, 100), tag: el.tagName.toLowerCase(), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { position: cs.position, backgroundColor: cs.backgroundColor, borderRadius: cs.borderRadius, boxShadow: cs.boxShadow, display: cs.display, gridTemplateColumns: cs.gridTemplateColumns, padding: cs.padding, zIndex: cs.zIndex, columnCount: cs.columnCount, maxHeight: cs.maxHeight, overflowY: cs.overflowY }, children: columns, linkCount: el.querySelectorAll('a').length, links: links.slice(0, 30) };
  });
  return JSON.stringify({ openPanels: panels });
})()
