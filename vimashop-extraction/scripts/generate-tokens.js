/**
 * Generate design token JSON files from extracted real data.
 */
const fs = require('fs');
const path = require('path');
const OUT = path.resolve(__dirname, '..');

const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(OUT, p), 'utf8'));

const computed = readJSON('design-system/computed-styles-key-elements.json');
const colorsCss = readJSON('design-system/colors-css-usage.json');
const cssVars = readJSON('design-system/css-variables.json');
const fontFaces = readJSON('design-system/font-faces.json');
const typography = readJSON('design-system/typography-usage.json');
const bps = readJSON('design-system/breakpoints.json');
const anims = readJSON('design-system/animations.json');

// ---------- colors.json ----------
const topColors = colorsCss.slice(0, 40).map(c => ({ originalValue: c.value, occurrences: c.occurrences }));
const keyColors = [];
const seen = new Set();
computed.forEach(el => {
  ['backgroundColor', 'color', 'borderTopColor'].forEach(k => {
    const v = el[k];
    if (v && v !== 'rgba(0, 0, 0, 0)' && v !== 'none' && !seen.has(v)) { seen.add(v); keyColors.push({ value: v, usage: el.label + ' → ' + k }); }
  });
});
fs.writeFileSync(path.join(OUT, 'design-system/colors.json'), JSON.stringify({
  note: 'رنگ‌ها از Computed Style عناصر کلیدی و شمارش استفاده در فایل‌های CSS واقعی استخراج شده‌اند.',
  cssVariableExamples: Object.entries(cssVars).slice(0, 30).map(([name, v]) => ({ name, value: v.value, files: v.files })),
  keyComputedColors: keyColors,
  cssFileOccurrencesTop: topColors,
}, null, 2));

// ---------- typography.json ----------
fs.writeFileSync(path.join(OUT, 'design-system/typography.json'), JSON.stringify({
  note: 'تایپوگرافی واقعی رندرشده در صفحه (TreeWalker روی متن‌ها) + font-faceهای CSS',
  fontFamilies: Object.entries(typography).map(([family, data]) => ({
    family,
    textNodeCount: data.count,
    sizes: data.sizes,
    weights: data.weights,
  })),
  fontFaces: fontFaces.map(f => ({ family: f.family, weight: f.weight, style: f.style, display: f.display, urls: f.urls, cssFile: f.cssFile })),
}, null, 2));

// ---------- spacing.json ----------
const spacing = {};
computed.forEach(el => {
  if (!el.found) return;
  ['padding', 'gap'].forEach(k => {
    const v = el[k];
    if (v && v !== 'normal' && v !== '0px' && !spacing[v]) spacing[v] = [];
    if (v && v !== 'normal' && v !== '0px' && spacing[v].length < 6 && !spacing[v].includes(el.label)) spacing[v].push(el.label);
  });
});
fs.writeFileSync(path.join(OUT, 'design-system/spacing.json'), JSON.stringify({
  note: 'مقادیر padding/gap مشاهده‌شده در عناصر کلیدی (Computed Style واقعی)',
  observed: spacing,
}, null, 2));

// ---------- containers.json ----------
const containerInfo = [];
['desktop-1920x1080', 'tablet-768x1024', 'mobile-390x844'].forEach(vp => {
  const m = readJSON(`measurements/${vp.split('-')[0]}/${vp}-measurements.json`);
  containerInfo.push({ viewport: vp, pageHeight: m.pageHeight, containers: m.container, header: m.header });
});
fs.writeFileSync(path.join(OUT, 'design-system/containers.json'), JSON.stringify({
  note: 'عرض کانتینر اصلی در سه نمای مرجع',
  views: containerInfo,
}, null, 2));

// ---------- grid.json ----------
const grids = {};
for (const vp of ['desktop-1920x1080', 'mobile-390x844']) {
  const cards = readJSON(`measurements/${vp.split('-')[0]}/${vp}-cards.json`);
  grids[vp] = cards.gridColumns;
}
fs.writeFileSync(path.join(OUT, 'design-system/grid.json'), JSON.stringify({
  note: 'grid-template-columns واقعی مشاهده‌شده در سکشن‌های صفحه',
  views: grids,
}, null, 2));

// ---------- borders.json / shadows.json / z-index.json ----------
const borders = [], shadows = [], zindexes = [];
const seenB = new Set(), seenS = new Set(), seenZ = new Set();
computed.forEach(el => {
  if (!el.found) return;
  if (el.border && el.border !== '0px none rgb(33, 37, 41)' && !seenB.has(el.border)) { seenB.add(el.border); borders.push({ value: el.border, usage: el.label }); }
  if (el.boxShadow && el.boxShadow !== 'none' && !seenS.has(el.boxShadow)) { seenS.add(el.boxShadow); shadows.push({ value: el.boxShadow, usage: el.label }); }
  if (el.zIndex && el.zIndex !== 'auto' && !seenZ.has(el.zIndex)) { seenZ.add(el.zIndex); zindexes.push({ value: el.zIndex, usage: el.label }); }
});
fs.writeFileSync(path.join(OUT, 'design-system/borders.json'), JSON.stringify({ observed: borders }, null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/shadows.json'), JSON.stringify({ observed: shadows }, null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/z-index.json'), JSON.stringify({ observed: zindexes }, null, 2));

// ---------- visual-effects.json ----------
const effects = [];
computed.forEach(el => {
  if (!el.found) return;
  if (el.borderRadius && el.borderRadius !== '0px') effects.push({ element: el.label, borderRadius: el.borderRadius });
});
fs.writeFileSync(path.join(OUT, 'design-system/visual-effects.json'), JSON.stringify({
  borderRadii: effects,
  animations: anims.slice(0, 40),
}, null, 2));

console.log('[done] design tokens generated');
