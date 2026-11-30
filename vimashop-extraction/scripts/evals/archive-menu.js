(() => {
  const btn = Array.from(document.querySelectorAll('.page-header button')).find(b => (b.textContent || '').includes('آرشیو محصولات'));
  if (!btn) return JSON.stringify({ found: false });
  const r = btn.getBoundingClientRect(); const cs = getComputedStyle(btn);
  return JSON.stringify({ found: true, cls: String(btn.className).slice(0, 100), text: (btn.textContent || '').trim().slice(0, 40), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { fontSize: cs.fontSize, fontWeight: cs.fontWeight, backgroundColor: cs.backgroundColor, color: cs.color, borderRadius: cs.borderRadius, padding: cs.padding, boxShadow: cs.boxShadow, border: cs.border } });
})()
