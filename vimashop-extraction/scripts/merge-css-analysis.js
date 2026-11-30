/**
 * Merge analysis of late-downloaded CSS files into design-system outputs.
 */
const fs = require('fs');
const path = require('path');
const OUT = path.resolve(__dirname, '..');

const NEW_FILES = ['source/stylesheets/app-D-EwCfbR.css', 'source/stylesheets/MainLayout-CBLEixBb.css'];

const colorRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;
const bpRe = /@media[^{]*\(min-width:\s*([\d.]+)px\)/g;
const kfRe = /@keyframes\s+([\w-]+)/g;
const varRe = /--[\w-]+\s*:\s*[^;}]+/g;
const ffRe = /@font-face\s*{[^}]+}/g;

const fonts = JSON.parse(fs.readFileSync(path.join(OUT, 'design-system/font-faces.json'), 'utf8'));
const colors = JSON.parse(fs.readFileSync(path.join(OUT, 'design-system/colors-css-usage.json'), 'utf8'));
const bps = JSON.parse(fs.readFileSync(path.join(OUT, 'design-system/breakpoints.json'), 'utf8'));
const anims = JSON.parse(fs.readFileSync(path.join(OUT, 'design-system/animations.json'), 'utf8'));
const vars = JSON.parse(fs.readFileSync(path.join(OUT, 'design-system/css-variables.json'), 'utf8'));

const colorMap = Object.fromEntries(colors.map(c => [c.value, c.occurrences]));
const bpMap = Object.fromEntries(bps.breakpoints.map(b => [b.px, b.ruleCount]));
const varMap = vars;

for (const rel of NEW_FILES) {
  const css = fs.readFileSync(path.join(OUT, rel), 'utf8');
  const file = path.basename(rel);
  let m;
  while ((m = ffRe.exec(css)) !== null) {
    const block = m[0];
    const family = (block.match(/font-family\s*:\s*([^;]+);/) || [])[1]?.trim();
    const weight = (block.match(/font-weight\s*:\s*([^;]+);/) || [])[1]?.trim();
    const src = (block.match(/src\s*:\s*([^;]+);/) || [])[1]?.trim();
    const urls = [...block.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)].map(u => u[2]);
    if (family) fonts.push({ family, weight, style: (block.match(/font-style\s*:\s*([^;]+);/) || [])[1]?.trim(), display: (block.match(/font-display\s*:\s*([^;]+);/) || [])[1]?.trim(), src, urls, cssFile: file });
  }
  while ((m = colorRe.exec(css)) !== null) { const c = m[0].toLowerCase(); colorMap[c] = (colorMap[c] || 0) + 1; }
  while ((m = bpRe.exec(css)) !== null) { const v = parseFloat(m[1]); bpMap[v] = (bpMap[v] || 0) + 1; }
  while ((m = kfRe.exec(css)) !== null) anims.push({ name: m[1], file });
  while ((m = varRe.exec(css)) !== null) {
    const decl = m[0].trim();
    const varName = decl.split(':')[0].trim();
    if (!varMap[varName]) varMap[varName] = { value: decl.split(':').slice(1).join(':').trim(), files: [] };
    if (varMap[varName].files.length < 5 && !varMap[varName].files.includes(file)) varMap[varName].files.push(file);
  }
}

fs.writeFileSync(path.join(OUT, 'design-system/font-faces.json'), JSON.stringify(fonts, null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/colors-css-usage.json'), JSON.stringify(
  Object.entries(colorMap).sort((a, b) => b[1] - a[1]).map(([value, occurrences]) => ({ value, occurrences })), null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/breakpoints.json'), JSON.stringify({
  source: 'min-width media queries استخراج‌شده از فایل‌های CSS واقعی (شامل هر دو فایل app css)',
  breakpoints: Object.entries(bpMap).map(([px, ruleCount]) => ({ px: Number(px), ruleCount })).sort((a, b) => a.px - b.px),
}, null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/animations.json'), JSON.stringify(anims, null, 2));
fs.writeFileSync(path.join(OUT, 'design-system/css-variables.json'), JSON.stringify(varMap, null, 2));

// update stylesheet manifest
const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'source/stylesheets/stylesheet-manifest.json'), 'utf8'));
manifest.order = manifest.order.map(o => {
  if (o.file === null) {
    const fname = o.url.split('/').pop();
    const p = path.join(OUT, 'source/stylesheets', fname);
    if (fs.existsSync(p)) return { url: o.url, file: `source/stylesheets/${fname}`, bytes: fs.statSync(p).size };
  }
  return o;
});
fs.writeFileSync(path.join(OUT, 'source/stylesheets/stylesheet-manifest.json'), JSON.stringify(manifest, null, 2));

console.log('[done] merged. font-faces:', fonts.length, '| colors:', Object.keys(colorMap).length,
  '| breakpoints:', Object.keys(bpMap).length, '| css-vars:', Object.keys(varMap).length, '| keyframes:', anims.length);
