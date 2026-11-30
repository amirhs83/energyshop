/**
 * VIMASHOP EXTRACTION — Phase 05/06/07/21
 * CSS download, @font-face discovery, color system, breakpoints, design tokens.
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-css.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

async function fetchCookieThenPage(page) {
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });
  // challenge reload happens automatically; wait for it
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent: UA, locale: 'fa-IR', timezoneId: 'Asia/Tehran',
  });
  const page = await context.newPage();
  await fetchCookieThenPage(page);
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await delay(100); }
    window.scrollTo(0, 0); await delay(600);
  });
  await page.evaluate(() => document.fonts.ready.then(() => true));

  // ---- 1. collect stylesheet URLs ----
  const cssUrls = await page.evaluate(() =>
    [...new Set(Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l => l.href))]
  );
  console.log('[ok] stylesheets found:', cssUrls.length);

  // ---- 2. download each stylesheet via context.request (uses browser cookie jar) ----
  const cssDir = path.join(OUT, 'source/stylesheets');
  const cssMeta = [];
  for (const url of cssUrls) {
    const fname = url.split('/').pop().split('?')[0];
    try {
      const resp = await context.request.get(url);
      const txt = await resp.text();
      if (!txt || txt.length < 50) throw new Error('empty or too short response, status ' + resp.status());
      fs.writeFileSync(path.join(cssDir, fname), txt);
      cssMeta.push({ url, file: `source/stylesheets/${fname}`, bytes: txt.length });
      console.log('  [css]', fname, txt.length, 'bytes');
    } catch (e) {
      cssMeta.push({ url, file: null, error: e.message });
      console.log('  [css-fail]', fname, e.message);
    }
  }
  fs.writeFileSync(path.join(OUT, 'source/stylesheets/stylesheet-manifest.json'),
    JSON.stringify({ order: cssMeta, note: 'ترتیب بارگذاری مطابق ترتیب تگ‌های link در DOM' }, null, 2));

  // ---- 3. analyze CSS content: fonts, colors, breakpoints ----
  const analysis = { fontFaces: [], colors: {}, breakpoints: {}, keyframes: [], cssVariables: {} };
  const colorRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;
  const bpRe = /@media[^{]*\(min-width:\s*([\d.]+)px\)/g;
  const kfRe = /@keyframes\s+([\w-]+)/g;
  const varRe = /--[\w-]+\s*:\s*[^;}]+/g;

  for (const m of cssMeta) {
    if (!m.file) continue;
    const css = fs.readFileSync(path.join(OUT, m.file), 'utf8');
    // font-faces
    const ffRe = /@font-face\s*{[^}]+}/g;
    let mm;
    while ((mm = ffRe.exec(css)) !== null) {
      const block = mm[0];
      const family = (block.match(/font-family\s*:\s*([^;]+);/) || [])[1]?.trim();
      const weight = (block.match(/font-weight\s*:\s*([^;]+);/) || [])[1]?.trim();
      const style = (block.match(/font-style\s*:\s*([^;]+);/) || [])[1]?.trim();
      const display = (block.match(/font-display\s*:\s*([^;]+);/) || [])[1]?.trim();
      const src = (block.match(/src\s*:\s*([^;]+);/) || [])[1]?.trim();
      const urls = [...block.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)].map(u => u[2]);
      analysis.fontFaces.push({ family, weight, style, display, src, urls, cssFile: m.file });
    }
    // colors
    let cm;
    while ((cm = colorRe.exec(css)) !== null) {
      const c = cm[0].toLowerCase();
      analysis.colors[c] = (analysis.colors[c] || 0) + 1;
    }
    // breakpoints
    while ((mm = bpRe.exec(css)) !== null) {
      const v = parseFloat(mm[1]);
      analysis.breakpoints[v] = (analysis.breakpoints[v] || 0) + 1;
    }
    // keyframes
    while ((mm = kfRe.exec(css)) !== null) analysis.keyframes.push({ name: mm[1], file: m.file });
    // variables
    while ((mm = varRe.exec(css)) !== null) {
      const decl = mm[0].trim();
      const varName = decl.split(':')[0].trim();
      if (!analysis.cssVariables[varName]) analysis.cssVariables[varName] = { value: decl.split(':').slice(1).join(':').trim(), files: [] };
      if (analysis.cssVariables[varName].files.length < 5 && !analysis.cssVariables[varName].files.includes(m.file)) analysis.cssVariables[varName].files.push(m.file);
    }
  }

  fs.writeFileSync(path.join(OUT, 'design-system/font-faces.json'), JSON.stringify(analysis.fontFaces, null, 2));
  fs.writeFileSync(path.join(OUT, 'design-system/colors-css-usage.json'), JSON.stringify(
    Object.entries(analysis.colors).sort((a, b) => b[1] - a[1]).map(([value, count]) => ({ value, occurrences: count })), null, 2));
  fs.writeFileSync(path.join(OUT, 'design-system/breakpoints.json'), JSON.stringify({
    source: 'min-width media queries استخراج‌شده از فایل‌های CSS واقعی',
    breakpoints: Object.entries(analysis.breakpoints).map(([px, count]) => ({ px: Number(px), ruleCount: count })).sort((a, b) => a.px - b.px),
  }, null, 2));
  fs.writeFileSync(path.join(OUT, 'design-system/animations.json'), JSON.stringify(analysis.keyframes, null, 2));
  fs.writeFileSync(path.join(OUT, 'design-system/css-variables.json'), JSON.stringify(analysis.cssVariables, null, 2));
  console.log('[ok] font-faces:', analysis.fontFaces.length, '| colors:', Object.keys(analysis.colors).length,
    '| breakpoints:', Object.keys(analysis.breakpoints).length, '| css-vars:', Object.keys(analysis.cssVariables).length);

  // ---- 4. download font files ----
  const fontDir = path.join(OUT, 'assets/fonts');
  const fontManifest = [];
  const fontUrls = [...new Set(analysis.fontFaces.flatMap(ff => (ff.urls || []).map(u => {
    if (u.startsWith('http')) return u;
    if (u.startsWith('/')) return BASE.replace(/\/$/, '') + u;
    const cssUrl = cssMeta.find(c => c.file === 'source/stylesheets/' + (ff.cssFile || ''))?.url || '';
    try { return new URL(u, cssUrl || BASE).href; } catch { return null; }
  })))];
  const fontUrlList = [...new Set(fontUrls.filter(Boolean))];

  for (const fu of fontUrlList) {
    const fname = fu.split('/').pop().split('?')[0];
    try {
      const resp = await context.request.get(fu);
      const buf = Buffer.from(await resp.body());
      if (!buf || buf.length < 100) throw new Error('empty font response, status ' + resp.status());
      fs.writeFileSync(path.join(fontDir, fname), buf);
      fontManifest.push({ url: fu, file: `assets/fonts/${fname}`, bytes: buf.length, sha256: require('crypto').createHash('sha256').update(buf).digest('hex') });
      console.log('  [font]', fname, buf.length, 'bytes');
    } catch (e) { fontManifest.push({ url: fu, error: e.message }); }
  }
  fs.writeFileSync(path.join(OUT, 'assets/fonts/font-manifest.json'), JSON.stringify(fontManifest, null, 2));

  // ---- 5. computed styles for key text/component archetypes ----
  const computed = await page.evaluate(() => {
    function pick(sel, label) {
      const el = document.querySelector(sel);
      if (!el) return { label, selector: sel, found: false };
      const cs = getComputedStyle(el);
      const keys = ['fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','textAlign','color','textTransform','textDecorationLine','direction','whiteSpace','overflow','textOverflow','backgroundColor','borderRadius','borderTopWidth','borderTopColor','boxShadow','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','display','gap','rowGap','columnGap','flexDirection','gridTemplateColumns','justifyContent','alignItems','width','height','maxWidth','minHeight','position','top','right','bottom','left','zIndex','overflowX','overflowY','transition','aspectRatio','objectFit','objectPosition','backgroundImage','border'];
      const out = { label, selector: sel, found: true, rect: (() => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) }; })() };
      for (const k of keys) out[k] = cs[k];
      return out;
    }
    const probes = [
      ['body', 'بدنه صفحه'],
      ['header', 'هدر اصلی'],
      ['header a img, header img', 'لوگوی هدر'],
      ['nav a', 'لینک ناوبری'],
      ['input[type=search], input[type=text]', 'ورودی جست‌وجو'],
      ['h1, h2', 'عنوان بخش'],
      ['h3', 'عنوان فرعی'],
      ['a', 'لینک عمومی'],
      ['button', 'دکمه عمومی'],
      ['.product-card, [class*=product]', 'کارت محصول (اولین تطابق)'],
      ['footer', 'فوتر'],
      ['footer a', 'لینک فوتر'],
      ['footer p, footer span', 'متن فوتر'],
      ['.swiper-container, .swiper', 'کانتینر اسلایدر'],
      ['img', 'تصویر عمومی'],
      ['p', 'پاراگراف عمومی'],
      ['span', 'span عمومی'],
    ];
    const results = [];
    const seen = new Set();
    for (const [sel, label] of probes) {
      const r = pick(sel, label);
      const key = r.selector;
      if (r.found && !seen.has(key)) { seen.add(key); results.push(r); }
      else if (!r.found) results.push(r);
    }
    return results;
  });
  fs.writeFileSync(path.join(OUT, 'design-system/computed-styles-key-elements.json'), JSON.stringify(computed, null, 2));
  console.log('[ok] computed styles probes:', computed.length);

  // ---- 6. rendered fonts actually used (CDP-like via document.fonts) ----
  const renderedFonts = await page.evaluate(() => {
    const fonts = {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n, count = 0;
    while ((n = walker.nextNode()) && count < 4000) {
      count++;
      const el = n.parentElement;
      if (!el) continue;
      const cs = getComputedStyle(el);
      const fam = cs.fontFamily;
      if (!fonts[fam]) fonts[fam] = { count: 0, sizes: {}, weights: {} };
      fonts[fam].count++;
      fonts[fam].sizes[cs.fontSize] = (fonts[fam].sizes[cs.fontSize] || 0) + 1;
      fonts[fam].weights[cs.fontWeight] = (fonts[fam].weights[cs.fontWeight] || 0) + 1;
    }
    return fonts;
  });
  fs.writeFileSync(path.join(OUT, 'design-system/typography-usage.json'), JSON.stringify(renderedFonts, null, 2));
  console.log('[ok] rendered font families:', Object.keys(renderedFonts).length);

  await browser.close();
  console.log('[done] css/typography/colors extraction complete');
}

main().catch(e => { console.error('[fatal]', e); process.exit(1); });
