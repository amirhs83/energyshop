/**
 * VIMASHOP EXTRACTION — Phase 01/02/03
 * Website discovery, technology detection, full load,
 * initial HTML + rendered DOM capture, homepage inventory.
 *
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node extract.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');

const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    userAgent: UA_DESKTOP,
    locale: 'fa-IR',
    timezoneId: 'Asia/Tehran',
  });

  const page = await context.newPage();

  // ---- network capture ----
  const networkLog = [];
  page.on('response', async (res) => {
    try {
      const req = res.request();
      networkLog.push({
        url: res.url(),
        method: req.method(),
        resourceType: req.resourceType(),
        status: res.status(),
        mimeType: (res.headers()['content-type'] || '').split(';')[0],
        size: res.headers()['content-length'] || null,
        initiator: null,
      });
    } catch (e) { /* ignore */ }
  });

  // ---- initial (server) HTML via plain HTTP GET (read-only) ----
  try {
    const serverHtml = await fetch(BASE, { headers: { 'User-Agent': UA_DESKTOP } }).then(r => r.text());
    fs.writeFileSync(path.join(OUT, 'source/original-response.html'), serverHtml);
    console.log('[ok] initial HTML saved:', serverHtml.length, 'bytes');
  } catch (e) {
    console.log('[warn] initial HTML fetch failed:', e.message);
  }

  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });

  // ---- wait for full render ----
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => console.log('[warn] networkidle timeout'));
  await page.evaluate(() => document.fonts.ready.then(() => true));
  console.log('[ok] fonts ready');

  // ---- progressive scroll to trigger lazy load ----
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    const step = 600;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await delay(120);
    }
    window.scrollTo(0, document.body.scrollHeight);
    await delay(1500);
    window.scrollTo(0, 0);
    await delay(800);
  });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  console.log('[ok] full scroll done, pageHeight:', await page.evaluate(() => document.body.scrollHeight));

  // ---- rendered DOM ----
  const renderedDom = await page.content();
  fs.writeFileSync(path.join(OUT, 'source/rendered-dom.html'), renderedDom);
  console.log('[ok] rendered DOM saved:', renderedDom.length, 'bytes');

  // ---- technology detection ----
  const tech = await page.evaluate(() => {
    const detected = [];
    const add = (name, source, confidence) => detected.push({ name, source, confidence });

    if (window.Vue || document.querySelector('[data-v-app]') || document.querySelector('[data-v-]')) add('Vue.js', 'window.Vue / data-v-* scoped attributes', 'high');
    if (document.querySelector('script[src*="/build/assets/"]')) add('Vite (build tool)', 'asset hash naming convention /build/assets/*-[hash].js', 'high');
    if (window.jQuery) add('jQuery', 'window.jQuery version ' + (window.jQuery.fn ? window.jQuery.fn.jquery : 'unknown'), 'high');
    if (window.Swiper || document.querySelector('.swiper')) add('Swiper (slider library)', 'window.Swiper / .swiper DOM elements', 'high');
    if (window.simplebar || document.querySelector('[data-simplebar], .simplebar-content-wrapper')) add('SimpleBar (custom scrollbar)', 'DOM data-simplebar attributes', 'medium');
    if (document.querySelector('[class*=toastify], #toastify')) add('Toastify (notifications)', 'toastify DOM/CSS classes', 'medium');
    if (document.querySelector('.jalali-datepicker, input[data-jdp]') || window.jalaliDatepicker) add('JalaliDatePicker', 'input[data-jdp] / CSS asset jalalidatepicker-*.css', 'medium');
    if (document.querySelector('link[href*="swiper"]')) add('Swiper CSS', 'stylesheet link href contains swiper', 'high');

    const scripts = Array.from(document.scripts).map(s => s.src).filter(Boolean);
    const styles = Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l => l.href);

    if (document.querySelector('[class*=laravel], meta[name=csrf-token]')) add('Laravel (backend hint)', 'csrf-token meta tag', 'medium');

    return {
      detected,
      htmlLang: document.documentElement.lang,
      htmlDir: document.documentElement.dir,
      bodyDir: getComputedStyle(document.body).direction,
      title: document.title,
      scripts,
      stylesheets: [...new Set(styles)],
      wpFound: !!document.querySelector('link[href*=wp-content], script[src*=wp-content], meta[name=generator][content*=WordPress]'),
      woocommerceFound: !!document.querySelector('body.woocommerce, [class*=woocommerce]'),
    };
  });

  fs.writeFileSync(path.join(OUT, 'TECHNOLOGY_REPORT.json'), JSON.stringify(tech, null, 2));
  console.log('[ok] technology detection:', JSON.stringify(tech.detected.map(d => d.name)));

  // ---- environment metadata ----
  const env = {
    os: process.platform,
    browser: 'Chromium (Playwright bundled)',
    playwrightVersion: require('playwright/package.json').version,
    devicePixelRatio: 1,
    browserZoom: 1,
    viewport: { width: 1920, height: 1080 },
    userAgent: UA_DESKTOP,
    touchCapability: false,
    locale: 'fa-IR',
    timezone: 'Asia/Tehran',
    internetAccess: true,
    javascriptEnabled: true,
    fontsLoaded: true,
    extractedAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(OUT, 'ENVIRONMENT.json'), JSON.stringify(env, null, 2));

  // ---- homepage inventory: section-level scan ----
  const inventory = await page.evaluate(() => {
    const secs = [];
    const candidates = document.querySelectorAll('header, nav, main, section, footer, [id], .swiper, aside');
    const seen = new Set();
    candidates.forEach((el) => {
      if (el.tagName === 'DIV' && !el.id) return;
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (rect.height < 4 && cs.display !== 'none') return;
      const key = el.tagName + (el.id ? '#' + el.id : '') + '.' + String(el.className).split(' ').slice(0, 2).join('.');
      if (seen.has(key)) return;
      seen.add(key);
      const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && rect.width > 0;
      secs.push({
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        classes: String(el.className).split(' ').filter(Boolean).slice(0, 6),
        selector: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''),
        visible,
        rect: { x: Math.round(rect.x), y: Math.round(rect.y + window.scrollY), w: Math.round(rect.width), h: Math.round(rect.height) },
        position: cs.position,
        zIndex: cs.zIndex,
        childCount: el.children.length,
        textPreview: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 120),
      });
    });
    return secs;
  });

  fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'data/homepage-inventory.json'), JSON.stringify(inventory, null, 2));
  console.log('[ok] inventory entries:', inventory.length);

  // ---- top-level structure of body (section order) ----
  const topLevel = await page.evaluate(() => {
    function describe(el, depth) {
      if (depth > 3) return null;
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const node = {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        classes: String(el.className).split(' ').filter(Boolean).slice(0, 8),
        display: cs.display,
        rect: { x: Math.round(rect.x), y: Math.round(rect.y + window.scrollY), w: Math.round(rect.width), h: Math.round(rect.height) },
        children: [],
      };
      if (depth < 3) {
        for (const child of el.children) {
          const c = describe(child, depth + 1);
          if (c && (c.rect.h > 0 || c.display !== 'none')) node.children.push(c);
        }
      }
      return node;
    }
    return describe(document.body, 0);
  });

  fs.writeFileSync(path.join(OUT, 'data/top-level-structure.json'), JSON.stringify(topLevel, null, 2));
  console.log('[ok] top-level structure saved');

  // ---- network manifest ----
  fs.writeFileSync(path.join(OUT, 'data/network-manifest.json'), JSON.stringify({
    capturedAt: new Date().toISOString(),
    viewport: '1920x1080',
    requestCount: networkLog.length,
    requests: networkLog,
  }, null, 2));
  console.log('[ok] network requests captured:', networkLog.length);

  await browser.close();
  console.log('[done] phase 01-03 extraction complete');
}

main().catch(e => { console.error('[fatal]', e); process.exit(1); });
