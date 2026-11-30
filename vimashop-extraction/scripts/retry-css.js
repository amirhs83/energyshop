/**
 * Retry download of failed CSS assets with longer timeout (read-only).
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

const FILES = [
  'https://car.vimascript.ir/build/assets/app-D-EwCfbR.css',
  'https://car.vimascript.ir/build/assets/MainLayout-CBLEixBb.css',
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ userAgent: UA, locale: 'fa-IR' });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});

  for (const url of FILES) {
    const fname = url.split('/').pop();
    try {
      const resp = await context.request.get(url, { timeout: 120000 });
      const txt = await resp.text();
      if (txt.length < 100 || txt.includes('<!DOCTYPE')) throw new Error('challenge page returned, status=' + resp.status());
      fs.writeFileSync(path.join(OUT, 'source/stylesheets', fname), txt);
      console.log('[ok]', fname, txt.length, 'bytes');
    } catch (e) {
      console.log('[fail]', fname, e.message.split('\n')[0]);
      // fallback: fetch inside page
      try {
        const txt = await page.evaluate(async (u) => await fetch(u).then(r => r.text()), url);
        if (txt.length > 100 && !txt.includes('<!DOCTYPE')) {
          fs.writeFileSync(path.join(OUT, 'source/stylesheets', fname), txt);
          console.log('[ok-fallback]', fname, txt.length, 'bytes');
        } else { console.log('[fail-fallback]', fname, 'challenge page'); }
      } catch (e2) { console.log('[fail-fallback]', fname, e2.message.split('\n')[0]); }
    }
  }
  await browser.close();
})();
