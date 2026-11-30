/**
 * Breakpoint behavior analysis: measure real rendered breakpoints
 * by scanning widths and detecting layout transitions.
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node breakpoint-analysis.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

const WIDTHS = [320, 360, 375, 390, 414, 430, 440, 500, 576, 577, 600, 700, 767, 768, 769, 780, 800, 834, 900, 991, 992, 1024, 1100, 1199, 1200, 1280, 1366, 1440, 1600, 1920];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, userAgent: UA_DESKTOP, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
  const page = await ctx.newPage();
  // load once at desktop to pass challenge; cookie persists in context
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});

  const rows = [];
  for (const w of WIDTHS) {
    const isMobileW = w < 768;
    await page.setViewportSize({ width: w, height: 900 });
    if (isMobileW) await page.setExtraHTTPHeaders({}); // keep same UA; responsive is CSS-based
    await page.waitForTimeout(700);
    const snap = await page.evaluate(() => {
      const vis = (sel) => { const el = document.querySelector(sel); if (!el) return false; const cs = getComputedStyle(el); return cs.display !== 'none' && el.getBoundingClientRect().width > 0; };
      const container = document.querySelector('.page-content .container');
      const cs = container ? getComputedStyle(container) : null;
      const card = Array.from(document.querySelectorAll('.related-product-container .card')).find(e => e.getBoundingClientRect().width > 0);
      return {
        pageW: window.innerWidth,
        desktopHeaderVisible: vis('.page-header'),
        mobileHeaderVisible: vis('.page-header-responsive'),
        bottomNavVisible: vis('.bottom-navigation-bar'),
        containerWidth: cs ? +container.getBoundingClientRect().width.toFixed(1) : null,
        containerMaxWidth: cs ? cs.maxWidth : null,
        containerPadding: cs ? cs.paddingLeft : null,
        sampleCardWidth: card ? +card.getBoundingClientRect().width.toFixed(1) : null,
        bodyW: document.body.getBoundingClientRect().width,
      };
    });
    rows.push(snap);
    console.log(snap.pageW, '| desk:', snap.desktopHeaderVisible ? 'Y' : 'n', 'mob:', snap.mobileHeaderVisible ? 'Y' : 'n', 'botnav:', snap.bottomNavVisible ? 'Y' : 'n', '| container:', snap.containerWidth, '| card:', snap.sampleCardWidth);
  }

  // detect transitions
  const transitions = [];
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    if (a.desktopHeaderVisible !== b.desktopHeaderVisible) transitions.push({ between: [a.pageW, b.pageW], what: 'desktopHeader visibility ' + a.desktopHeaderVisible + '→' + b.desktopHeaderVisible });
    if (a.bottomNavVisible !== b.bottomNavVisible) transitions.push({ between: [a.pageW, b.pageW], what: 'bottomNav visibility ' + a.bottomNavVisible + '→' + b.bottomNavVisible });
    if (a.containerWidth !== b.containerWidth) transitions.push({ between: [a.pageW, b.pageW], what: 'container width ' + a.containerWidth + '→' + b.containerWidth });
  }

  fs.writeFileSync(path.join(OUT, 'measurements/breakpoint-analysis.json'), JSON.stringify({
    note: 'رفتار واقعی صفحه در عرض‌های مختلف (رفتار مرورگر + CSS). Bootstrap breakpoints: 576/768/992/1200/1400',
    scans: rows,
    detectedTransitions: transitions,
  }, null, 2));
  console.log('[done] transitions:', transitions.length);
  await browser.close();
})().catch(e => { console.error('[fatal]', e.message.split('\n')[0]); process.exit(1); });
