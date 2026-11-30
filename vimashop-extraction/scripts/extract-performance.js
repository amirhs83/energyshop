/**
 * VIMASHOP EXTRACTION — Phase 17 (performance & loading behavior, read-only)
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-performance.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, userAgent: UA, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
  const page = await ctx.newPage();

  const timings = [];
  page.on('response', async (res) => {
    const req = res.request();
    timings.push({
      url: res.url().slice(0, 140),
      type: req.resourceType(),
      status: res.status(),
      timing: res.request().timing(),
    });
  });

  const t0 = Date.now();
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  const domLoaded = Date.now() - t0;
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
  const networkIdle = Date.now() - t0;

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    const lcpCandidates = [];
    try {
      new PerformanceObserver(() => {}).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) { /* ignore */ }
    const resources = performance.getEntriesByType('resource');
    const byType = {};
    let totalTransfer = 0;
    resources.forEach(r => {
      const t = r.initiatorType || 'other';
      byType[t] = (byType[t] || 0) + 1;
      totalTransfer += r.transferSize || 0;
    });
    const imgs = Array.from(document.images);
    return {
      navigation: nav ? {
        dns: +(nav.domainLookupEnd - nav.domainLookupStart).toFixed(1),
        tcp: +(nav.connectEnd - nav.connectStart).toFixed(1),
        ttfb: +nav.responseStart.toFixed(1),
        htmlDownload: +(nav.responseEnd - nav.responseStart).toFixed(1),
        domInteractive: +nav.domInteractive.toFixed(1),
        domContentLoaded: +nav.domContentLoadedEventEnd.toFixed(1),
        loadEvent: +nav.loadEventEnd.toFixed(1),
        transferSize: nav.transferSize,
      } : null,
      paint: paint.map(p => ({ name: p.name, time: +p.startTime.toFixed(1) })),
      resourceCount: resources.length,
      byInitiatorType: byType,
      totalTransferBytes: totalTransfer,
      images: {
        total: imgs.length,
        lazy: imgs.filter(i => i.loading === 'lazy').length,
        eager: imgs.filter(i => i.loading === 'eager').length,
        noLoadingAttr: imgs.filter(i => !i.loading).length,
        complete: imgs.filter(i => i.complete).length,
      },
      scripts: document.scripts.length,
      stylesheets: document.querySelectorAll('link[rel=stylesheet]').length,
      iframes: document.querySelectorAll('iframe').length,
    };
  });

  const layoutShift = await page.evaluate(() => new Promise((resolve) => {
    let cls = 0;
    try {
      const po = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) cls += entry.value;
        }
      });
      po.observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => { po.disconnect(); resolve(+cls.toFixed(4)); }, 2500);
    } catch (e) { resolve(null); }
  }));

  const report = {
    measuredAt: new Date().toISOString(),
    viewport: '1920x1080, DPR 1, fresh context',
    network: 'sandbox outbound',
    wallClock: { domLoadedMs: domLoaded, networkIdleMs: networkIdle },
    navigationTiming: metrics.navigation,
    paint: metrics.paint,
    resources: {
      count: metrics.resourceCount,
      byInitiatorType: metrics.byInitiatorType,
      totalTransferBytes: metrics.totalTransferBytes,
      scripts: metrics.scripts,
      stylesheets: metrics.stylesheets,
      iframes: metrics.iframes,
    },
    images: metrics.images,
    cumulativeLayoutShift: layoutShift,
    notes: [
      'سایت با چالش کوکی JS شروع می‌شود (_dgjsc) سپس reload انجام می‌شود؛ این رفتار بخشی از Load اولیه است.',
      'اعداد Performance به شبکه sandbox وابسته‌اند؛ برای مقایسه باید در شرایط یکسان تکرار شود.',
    ],
  };

  fs.writeFileSync(path.join(OUT, 'performance/performance-report.json'), JSON.stringify(report, null, 2));
  console.log('[ok] performance captured: TTFB', metrics.navigation?.ttfb, 'ms, resources', metrics.resourceCount, 'CLS', layoutShift);
  await browser.close();
})().catch(e => { console.error('[fatal]', e.message.split('\n')[0]); process.exit(1); });
