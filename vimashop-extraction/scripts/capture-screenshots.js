/**
 * VIMASHOP EXTRACTION — Phase 18 (screenshot dataset)
 * Usage: node capture-screenshots.js <batchName>
 *   batchName: desktop | tablet | mobile | components
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

const manifest = [];
const batch = process.argv[2] || 'desktop';

const VIEWPORTS = {
  desktop: [
    { name: 'desktop-1920x1080', w: 1920, h: 1080, ua: UA_DESKTOP, dsf: 1, touch: false },
    { name: 'desktop-1440x900', w: 1440, h: 900, ua: UA_DESKTOP, dsf: 1, touch: false },
    { name: 'desktop-1366x768', w: 1366, h: 768, ua: UA_DESKTOP, dsf: 1, touch: false },
    { name: 'desktop-1280x800', w: 1280, h: 800, ua: UA_DESKTOP, dsf: 1, touch: false },
    { name: 'desktop-1024x768', w: 1024, h: 768, ua: UA_DESKTOP, dsf: 1, touch: false },
  ],
  tablet: [
    { name: 'tablet-834x1194', w: 834, h: 1194, ua: UA_DESKTOP, dsf: 2, touch: true },
    { name: 'tablet-768x1024', w: 768, h: 1024, ua: UA_DESKTOP, dsf: 2, touch: true },
  ],
  mobile: [
    { name: 'mobile-440x956', w: 440, h: 956, ua: UA_MOBILE, dsf: 3, touch: true },
    { name: 'mobile-430x932', w: 430, h: 932, ua: UA_MOBILE, dsf: 3, touch: true },
    { name: 'mobile-414x896', w: 414, h: 896, ua: UA_MOBILE, dsf: 2, touch: true },
    { name: 'mobile-390x844', w: 390, h: 844, ua: UA_MOBILE, dsf: 3, touch: true },
    { name: 'mobile-375x812', w: 375, h: 812, ua: UA_MOBILE, dsf: 3, touch: true },
    { name: 'mobile-360x800', w: 360, h: 800, ua: UA_MOBILE, dsf: 3, touch: true },
  ],
};

async function loadFully(page) {
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await delay(80); }
    window.scrollTo(0, document.body.scrollHeight); await delay(1000);
    window.scrollTo(0, 0); await delay(500);
  });
}

function record(file, vp, kind, scrollPos, note) {
  manifest.push({
    file,
    viewport: vp ? `${vp.w}x${vp.h}` : '1920x1080',
    dpr: vp ? vp.dsf : 1,
    kind,
    scrollPosition: scrollPos,
    note: note || null,
    capturedAt: new Date().toISOString(),
  });
}

(async () => {
  const browser = await chromium.launch({ headless: true });

  if (batch === 'components') {
    // desktop component-level screenshots
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, userAgent: UA_DESKTOP, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
    const page = await ctx.newPage();
    await loadFully(page);
    const dir = path.join(OUT, 'screenshots/components');

    const shots = [
      ['.header-two', 'desktop-header-full.png'],
      ['.page-header', 'desktop-page-header.png'],
      ['footer', 'desktop-footer.png'],
      ['.top-banner-section', 'desktop-top-banner.png'],
      ['.amazing-product--card', 'desktop-product-card-amazing.png'],
      ['.smart-product--card', 'desktop-product-card-smart.png'],
      ['.related-product-container .card', 'desktop-product-card-related.png'],
      ['.column-product-container .card', 'desktop-product-card-column.png'],
      ['.story-product', 'desktop-story-item.png'],
      ['.sm-product-list-type-1', 'desktop-sm-product-list.png'],
      ['.swiper-main-slider', 'desktop-hero-slider.png'],
      ['.swiper-categories-slider', 'desktop-categories-slider.png'],
      ['.swiper-brands-slider', 'desktop-brands-slider.png'],
      ['.blog-article-image-box-container', 'desktop-blog-section.png'],
      ['.support-floating-button', 'desktop-floating-support.png'],
    ];
    for (const [sel, fname] of shots) {
      const el = await page.$(sel);
      if (el) {
        try {
          await el.scrollIntoViewIfNeeded();
          await page.waitForTimeout(400);
          await el.screenshot({ path: path.join(dir, fname) });
          record('screenshots/components/' + fname, null, 'component', 'scrolled-to-element', 'selector: ' + sel);
          console.log('[shot]', fname);
        } catch (e) { console.log('[fail]', fname, e.message.split('\n')[0]); }
      } else console.log('[skip]', fname, 'selector not found:', sel);
    }

    // hover state on a product card
    const card = await page.$('.related-product-container .card');
    if (card) {
      await card.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await card.hover();
      await page.waitForTimeout(900);
      await card.screenshot({ path: path.join(dir, 'desktop-product-card-hover.png') });
      record('screenshots/components/desktop-product-card-hover.png', null, 'component', 'hover', 'hover on .related-product-container .card');
      console.log('[shot] desktop-product-card-hover.png');
    }

    // discounted card
    const discCard = await page.$('.amazing-product--card');
    if (discCard) {
      await discCard.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await discCard.screenshot({ path: path.join(dir, 'desktop-product-card-discounted.png') });
      record('screenshots/components/desktop-product-card-discounted.png', null, 'component', 'scrolled', 'amazing = discounted card');
      console.log('[shot] desktop-product-card-discounted.png');
    }
    await ctx.close();
  } else {
    for (const vp of VIEWPORTS[batch]) {
      const ctx = await browser.newContext({
        viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: vp.dsf, userAgent: vp.ua,
        locale: 'fa-IR', timezoneId: 'Asia/Tehran', hasTouch: vp.touch, isMobile: vp.touch && vp.w < 800,
      });
      const page = await ctx.newPage();
      try {
        await loadFully(page);
        const sub = batch;
        const dirFull = path.join(OUT, 'screenshots', sub);
        fs.mkdirSync(path.join(OUT, 'screenshots/first-fold'), { recursive: true });

        // full page
        const fullF = `${vp.name}-fullpage.png`;
        await page.screenshot({ path: path.join(dirFull, fullF), fullPage: true });
        record('screenshots/' + sub + '/' + fullF, vp, 'fullpage', 0);
        console.log('[shot]', fullF);

        // first fold
        const foldF = `${vp.name}-first-fold.png`;
        await page.screenshot({ path: path.join(OUT, 'screenshots/first-fold', foldF), fullPage: false });
        record('screenshots/first-fold/' + foldF, vp, 'first-fold', 0);
        console.log('[shot]', foldF);

        // mobile menu open (mobile only)
        if (vp.touch && vp.w < 800) {
          const burger = await page.$('.page-header-responsive .navigation-container--icon');
          if (burger) {
            await burger.click().catch(() => {});
            await page.waitForTimeout(1000);
            const menuF = `${vp.name}-navigation-open.png`;
            await page.screenshot({ path: path.join(OUT, 'screenshots/interactions', menuF), fullPage: false });
            record('screenshots/interactions/' + menuF, vp, 'interaction', 0, 'mobile navigation dropdown opened');
            console.log('[shot]', menuF);
            await page.keyboard.press('Escape');
            await page.waitForTimeout(400);
          }
        }
      } catch (e) {
        console.log('[fail]', vp.name, e.message.split('\n')[0]);
      }
      await ctx.close();
    }
  }

  // merge manifest
  const mPath = path.join(OUT, 'screenshots/screenshot-manifest.json');
  let existing = [];
  try { existing = JSON.parse(fs.readFileSync(mPath, 'utf8')).items || []; } catch (e) { }
  const all = [...existing, ...manifest];
  const seen = new Set();
  const dedup = all.filter(m => { const k = m.file; if (seen.has(k)) return false; seen.add(k); return true; });
  fs.writeFileSync(mPath, JSON.stringify({ items: dedup }, null, 2));
  console.log('[done] batch', batch, 'manifest total:', dedup.length);
  await browser.close();
})().catch(e => { console.error('[fatal]', e.message.split('\n')[0]); process.exit(1); });
