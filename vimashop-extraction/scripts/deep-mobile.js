/**
 * Mobile deep-dive: card analysis + mobile header + mobile drawer.
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node deep-mobile.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, userAgent: UA_MOBILE,
    locale: 'fa-IR', timezoneId: 'Asia/Tehran', hasTouch: true, isMobile: true,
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

  const cards = await page.evaluate(() => {
    const detail = (el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const img = el.querySelector('img');
      const title = el.querySelector('.product-title, .card-title, h3, h2, [class*="title"]');
      const priceNew = el.querySelector('[class*="price"], .price');
      const discountEl = el.querySelector('[class*="discount"], [class*="off"]');
      return {
        classes: String(el.className).slice(0, 120),
        rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
        computed: { display: cs.display, flexDirection: cs.flexDirection, padding: cs.padding, borderRadius: cs.borderRadius, border: cs.border, boxShadow: cs.boxShadow, backgroundColor: cs.backgroundColor, gap: cs.gap },
        image: img ? (() => { const cs2 = getComputedStyle(img); const ri = img.getBoundingClientRect(); return { src: img.currentSrc || img.src, natural: { w: img.naturalWidth, h: img.naturalHeight }, rendered: { w: +ri.width.toFixed(1), h: +ri.height.toFixed(1) }, objectFit: cs2.objectFit }; })() : null,
        title: title ? { text: (title.textContent || '').trim().slice(0, 80), fontSize: getComputedStyle(title).fontSize, fontWeight: getComputedStyle(title).fontWeight, lineHeight: getComputedStyle(title).lineHeight, color: getComputedStyle(title).color, webkitLineClamp: getComputedStyle(title).webkitLineClamp, overflow: getComputedStyle(title).overflow } : null,
        price: priceNew ? { text: (priceNew.textContent || '').trim().slice(0, 80), fontSize: getComputedStyle(priceNew).fontSize, fontWeight: getComputedStyle(priceNew).fontWeight, color: getComputedStyle(priceNew).color } : null,
        discount: discountEl ? { text: (discountEl.textContent || '').trim().slice(0, 40), backgroundColor: getComputedStyle(discountEl).backgroundColor, color: getComputedStyle(discountEl).color, fontSize: getComputedStyle(discountEl).fontSize, borderRadius: getComputedStyle(discountEl).borderRadius } : null,
      };
    };
    const uniq = (arr, keyFn) => { const seen = new Set(); const out = []; for (const a of arr) { const k = keyFn(a); if (!seen.has(k)) { seen.add(k); out.push(a); } } return out; };
    const sels = [['.amazing-product--card', 'amazing'], ['.smart-product--card', 'smart'], ['.related-product-container .card', 'related'], ['.single-product-slider .card', 'single-slider'], ['.story-product', 'story'], ['.sm-product-list-type-1', 'sm-product-list'], ['.column-product-container .card', 'column']];
    const cards = {};
    for (const [sel, kind] of sels) {
      const els = Array.from(document.querySelectorAll(sel)).filter(e => e.getBoundingClientRect().width > 0);
      cards[kind] = { selector: sel, count: els.length, variants: uniq(els.slice(0, 8).map(detail), c => JSON.stringify([c.classes, Math.round(c.rect.w)])).slice(0, 6) };
    }
    return cards;
  });
  fs.writeFileSync(path.join(OUT, 'components/product-cards/mobile-card-analysis.json'), JSON.stringify(cards, null, 2));
  console.log('[ok] mobile cards:', Object.entries(cards).filter(([k, v]) => v.count > 0).map(([k, v]) => k + ':' + v.count).join(', '));

  const mobileHeader = await page.evaluate(() => {
    const det = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      return { cls: String(el.className).slice(0, 120), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { display: cs.display, position: cs.position, backgroundColor: cs.backgroundColor, padding: cs.padding, boxShadow: cs.boxShadow, gap: cs.gap, justifyContent: cs.justifyContent, alignItems: cs.alignItems } };
    };
    const ph = document.querySelector('.page-header-responsive');
    const icons = ph ? Array.from(ph.querySelectorAll('a, button')).slice(0, 20).map(el => ({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70), href: el.getAttribute ? el.getAttribute('href') : null, text: (el.textContent || '').trim().slice(0, 24), rect: (() => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() })) : [];
    const logo = ph ? ph.querySelector('img') : null;
    const searchInput = ph ? ph.querySelector('input') : null;
    const bottomNav = document.querySelector('[class*="bottom-nav"], nav[class*="bottom"], [class*="mobile-navigation"]');
    const allFixed = Array.from(document.querySelectorAll('body *')).filter(el => { const cs = getComputedStyle(el); return cs.position === 'fixed' && el.getBoundingClientRect().width > 0; }).slice(0, 15).map(el => ({ cls: String(el.className).slice(0, 70), tag: el.tagName.toLowerCase(), rect: (() => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() }));
    return {
      responsiveHeader: det(ph),
      logo: logo ? { src: logo.currentSrc || logo.src, rendered: { w: +logo.getBoundingClientRect().width.toFixed(1), h: +logo.getBoundingClientRect().height.toFixed(1) } } : null,
      search: searchInput ? { placeholder: searchInput.getAttribute('placeholder'), rect: (() => { const r = searchInput.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() } : null,
      icons,
      bottomNav: bottomNav ? det(bottomNav) : null,
      fixedElements: allFixed,
    };
  });
  fs.writeFileSync(path.join(OUT, 'components/header/mobile-header-analysis.json'), JSON.stringify(mobileHeader, null, 2));
  console.log('[ok] mobile header, fixed elements:', mobileHeader.fixedElements.length);

  // mobile menu drawer test (open via click on hamburger)
  const drawer = await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    const burger = document.querySelector('.page-header-responsive .ri-menu-4-line, .page-header-responsive [class*="menu"], .page-header-responsive button');
    if (!burger) return { found: false };
    const clickable = burger.closest('button, a, [role=button], div') || burger;
    clickable.click();
    await delay(1200);
    const drawerEls = Array.from(document.querySelectorAll('.offcanvas, .drawer, [class*="sidebar"], [class*="menu-list"], [class*="nav-menu"]')).filter(e => e.getBoundingClientRect().width > 0).map(e => {
      const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { cls: String(e.className).slice(0, 90), rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, position: cs.position, backgroundColor: cs.backgroundColor, transition: cs.transition };
    });
    const overlay = document.querySelector('.offcanvas-backdrop, [class*="overlay"], [class*="backdrop"]');
    return { found: true, burgerCls: String(burger.className).slice(0, 60), drawerEls, overlay: overlay ? { cls: String(overlay.className).slice(0, 60), opacity: getComputedStyle(overlay).opacity, bg: getComputedStyle(overlay).backgroundColor } : null };
  });
  fs.writeFileSync(path.join(OUT, 'behavior/mobile-drawer.json'), JSON.stringify(drawer, null, 2));
  console.log('[ok] mobile drawer test, drawers:', (drawer.drawerEls || []).length);

  await ctx.close();
  await browser.close();
  console.log('[done] mobile deep-dive complete');
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
