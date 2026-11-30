/**
 * Single-viewport measurement extractor (parallelizable).
 * Usage: node measure-viewport.js <name> <w> <h> <ua:desktop|mobile> <touch:0|1> <dsf>
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

const [, , name, wArg, hArg, uaType, touchArg, dsfArg] = process.argv;
const w = parseInt(wArg), h = parseInt(hArg);
const ua = uaType === 'mobile' ? UA_MOBILE : UA_DESKTOP;
const touch = touchArg === '1';
const dsf = parseFloat(dsfArg || '1');

const MEASURE_FN = () => {
  const r2 = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1),
      w: +r.width.toFixed(1), h: +r.height.toFixed(1),
      marginTop: cs.marginTop, marginRight: cs.marginRight, marginBottom: cs.marginBottom, marginLeft: cs.marginLeft,
      paddingTop: cs.paddingTop, paddingRight: cs.paddingRight, paddingBottom: cs.paddingBottom, paddingLeft: cs.paddingLeft,
      display: cs.display, position: cs.position, zIndex: cs.zIndex,
      gap: cs.gap, gridTemplateColumns: cs.gridTemplateColumns, flexDirection: cs.flexDirection,
      backgroundColor: cs.backgroundColor, borderRadius: cs.borderRadius, boxShadow: cs.boxShadow,
      overflowX: cs.overflowX, overflowY: cs.overflowY,
      fontSize: cs.fontSize, fontWeight: cs.fontWeight, fontFamily: cs.fontFamily, color: cs.color,
    };
  };
  const sections = Array.from(document.querySelectorAll('.page-content > div')).map((c, i) => ({
    order: i,
    classes: String(c.className),
    rect: r2(c),
    sectionTitle: (c.querySelector('h2,h3,.section-title,[class*="title"]')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
  }));
  const containers = [...new Set(Array.from(document.querySelectorAll('.page-content > div.container')).map(c => {
    const cs = getComputedStyle(c);
    const r = c.getBoundingClientRect();
    return { maxWidth: cs.maxWidth, width: +r.width.toFixed(1), marginLeft: cs.marginLeft, marginRight: cs.marginRight, paddingLeft: cs.paddingLeft, paddingRight: cs.paddingRight };
  }))];
  return {
    viewport: { w: window.innerWidth, h: window.innerHeight },
    pageHeight: document.body.scrollHeight,
    htmlDir: document.documentElement.dir || getComputedStyle(document.documentElement).direction,
    bodyDir: getComputedStyle(document.body).direction,
    container: containers,
    header: {
      topBanner: r2(document.querySelector('.top-banner-section')),
      desktopHeader: r2(document.querySelector('.page-header')),
      mobileHeader: r2(document.querySelector('.page-header-responsive')),
      headerRoot: r2(document.querySelector('.header-two')),
    },
    sections,
    footer: r2(document.querySelector('footer')),
    floating: r2(document.querySelector('.support-floating-button')),
  };
};

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: dsf, userAgent: ua,
    locale: 'fa-IR', timezoneId: 'Asia/Tehran', hasTouch: touch, isMobile: touch && w < 800,
  });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await delay(80); }
    window.scrollTo(0, document.body.scrollHeight); await delay(1000);
    window.scrollTo(0, 0); await delay(400);
  });

  const dir = path.join(OUT, 'measurements', name.split('-')[0]);
  fs.mkdirSync(dir, { recursive: true });

  const measurements = await page.evaluate(MEASURE_FN);
  fs.writeFileSync(path.join(dir, `${name}-measurements.json`), JSON.stringify(measurements, null, 2));

  const cardsSummary = await page.evaluate(() => {
    const groups = {};
    ['.amazing-product--card', '.smart-product--card', '.related-product-container .card', '.single-product-slider .card', '.story-product', '.sm-product-list-type-1', '.column-product-container .card'].forEach(sel => {
      const els = Array.from(document.querySelectorAll(sel)).filter(e => e.getBoundingClientRect().width > 0);
      if (!els.length) return;
      const first = els[0];
      const r = first.getBoundingClientRect();
      const cs = getComputedStyle(first);
      groups[sel] = { count: els.length, w: +r.width.toFixed(1), h: +r.height.toFixed(1), borderRadius: cs.borderRadius, boxShadow: cs.boxShadow, padding: cs.padding };
    });
    const cols = {};
    document.querySelectorAll('.page-content > div').forEach((c, i) => {
      const inner = c.querySelector('[class*="row"], [class*="grid"], .swiper-wrapper');
      if (inner) {
        const cs = getComputedStyle(inner);
        if (cs.gridTemplateColumns && cs.gridTemplateColumns !== 'none') cols['section-' + i] = cs.gridTemplateColumns;
      }
    });
    return { cards: groups, gridColumns: cols };
  });
  fs.writeFileSync(path.join(dir, `${name}-cards.json`), JSON.stringify(cardsSummary, null, 2));

  console.log('[ok]', name, 'pageHeight:', measurements.pageHeight, 'sections:', measurements.sections.length);
  await ctx.close();
  await browser.close();
})().catch(e => { console.error('[fatal]', name, e.message.split('\n')[0]); process.exit(1); });
