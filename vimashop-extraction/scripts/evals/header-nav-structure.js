(() => {
  const ph = document.querySelector('.page-header');
  const walk = (el, depth) => {
    if (!el || depth > 4) return null;
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    const node = { tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70), rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1), x: +r.x.toFixed(1) }, display: cs.display, children: [] };
    if (depth < 4) for (const c of el.children) { const ch = walk(c, depth + 1); if (ch) node.children.push(ch); }
    return node;
  };
  return JSON.stringify(walk(ph, 0));
})()
