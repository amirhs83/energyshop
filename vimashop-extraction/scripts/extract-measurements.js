/**
 * VIMASHOP EXTRACTION — Phase 04 + 09/10/11 + 12 + 19
 * Multi-viewport geometry measurement, component deep-dive,
 * product card reverse engineering, content snapshot.
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-measurements.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

const VIEWPORTS = [
  { name: 'desktop-1920x1080', w: 1920, h: 1080, ua: UA_DESKTOP, touch: false, dsf: 1 },
  { name: 'desktop-1440x900', w: 1440, h: 900, ua: UA_DESKTOP, touch: false, dsf: 1 },
  { name: 'desktop-1366x768', w: 1366, h: 768, ua: UA_DESKTOP, touch: false, dsf: 1 },
  { name: 'desktop-1280x800', w: 1280, h: 800, ua: UA_DESKTOP, touch: false, dsf: 1 },
  { name: 'desktop-1024x768', w: 1024, h: 768, ua: UA_DESKTOP, touch: false, dsf: 1 },
  { name: 'tablet-834x1194', w: 834, h: 1194, ua: UA_DESKTOP, touch: true, dsf: 2 },
  { name: 'tablet-768x1024', w: 768, h: 1024, ua: UA_DESKTOP, touch: true, dsf: 2 },
  { name: 'mobile-440x956', w: 440, h: 956, ua: UA_MOBILE, touch: true, dsf: 3 },
  { name: 'mobile-430x932', w: 430, h: 932, ua: UA_MOBILE, touch: true, dsf: 3 },
  { name: 'mobile-414x896', w: 414, h: 896, ua: UA_MOBILE, touch: true, dsf: 2 },
  { name: 'mobile-390x844', w: 390, h: 844, ua: UA_MOBILE, touch: true, dsf: 3 },
  { name: 'mobile-375x812', w: 375, h: 812, ua: UA_MOBILE, touch: true, dsf: 3 },
  { name: 'mobile-360x800', w: 360, h: 800, ua: UA_MOBILE, touch: true, dsf: 3 },
];

async function loadFully(page) {
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 40000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    const step = 700;
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await delay(90); }
    window.scrollTo(0, document.body.scrollHeight); await delay(1200);
    window.scrollTo(0, 0); await delay(600);
  });
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
}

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

const CARD_FN = () => {
  const detail = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const rect = { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) };
    const img = el.querySelector('img');
    const title = el.querySelector('.product-title, .card-title, h3, h2, [class*="title"]');
    const priceNew = el.querySelector('[class*="price"], .price');
    const discountEl = el.querySelector('[class*="discount"], [class*="off"]');
    return {
      classes: String(el.className).slice(0, 120),
      rect,
      computed: {
        display: cs.display, flexDirection: cs.flexDirection, padding: cs.padding, borderRadius: cs.borderRadius,
        border: cs.border, boxShadow: cs.boxShadow, backgroundColor: cs.backgroundColor, overflow: cs.overflow,
        gridTemplateColumns: cs.gridTemplateColumns, gap: cs.gap,
      },
      image: img ? (() => { const cs2 = getComputedStyle(img); const ri = img.getBoundingClientRect(); return { src: img.currentSrc || img.src, natural: { w: img.naturalWidth, h: img.naturalHeight }, rendered: { w: +ri.width.toFixed(1), h: +ri.height.toFixed(1) }, objectFit: cs2.objectFit, borderRadius: cs2.borderRadius, loading: img.loading, classes: String(img.className).slice(0, 80) }; })() : null,
      title: title ? { text: (title.textContent || '').trim().slice(0, 100), fontSize: getComputedStyle(title).fontSize, fontWeight: getComputedStyle(title).fontWeight, lineHeight: getComputedStyle(title).lineHeight, color: getComputedStyle(title).color, maxHeight: getComputedStyle(title).maxHeight, height: getComputedStyle(title).height, webkitLineClamp: getComputedStyle(title).webkitLineClamp, overflow: getComputedStyle(title).overflow, textAlign: getComputedStyle(title).textAlign } : null,
      price: priceNew ? { text: (priceNew.textContent || '').trim().slice(0, 80), fontSize: getComputedStyle(priceNew).fontSize, fontWeight: getComputedStyle(priceNew).fontWeight, color: getComputedStyle(priceNew).color } : null,
      discount: discountEl ? { text: (discountEl.textContent || '').trim().slice(0, 40), backgroundColor: getComputedStyle(discountEl).backgroundColor, color: getComputedStyle(discountEl).color, fontSize: getComputedStyle(discountEl).fontSize, borderRadius: getComputedStyle(discountEl).borderRadius } : null,
    };
  };

  const uniq = (arr, keyFn) => {
    const seen = new Set(); const out = [];
    for (const a of arr) { const k = keyFn(a); if (!seen.has(k)) { seen.add(k); out.push(a); } }
    return out;
  };

  const cardSelectors = [
    ['.amazing-product--card', 'amazing (پیشنهاد شگفت‌انگیز)'],
    ['.smart-product--card', 'smart'],
    ['.related-product-container .card', 'related/simple'],
    ['.single-product-slider .card', 'single-slider'],
    ['.story-product', 'story'],
    ['.sm-product-list-type-1', 'sm-product-list'],
    ['.column-product-container .card', 'column'],
  ];

  const cards = {};
  for (const [sel, kind] of cardSelectors) {
    const els = Array.from(document.querySelectorAll(sel)).filter(e => e.getBoundingClientRect().width > 0);
    cards[kind] = { selector: sel, count: els.length, variants: uniq(els.slice(0, 8).map(detail), c => JSON.stringify([c.classes, Math.round(c.rect.w), Math.round(c.rect.h)])).slice(0, 6) };
  }

  // section headers / titles
  const titles = Array.from(document.querySelectorAll('.product-list-header, .section-title, [class*="list-header"]')).slice(0, 20).map(el => ({
    classes: String(el.className).slice(0, 80),
    text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    computed: (() => { const cs = getComputedStyle(el); return { fontSize: cs.fontSize, fontWeight: cs.fontWeight, display: cs.display, justifyContent: cs.justifyContent, padding: cs.padding, borderRadius: cs.borderRadius, background: cs.backgroundColor }; })(),
  }));

  return { cards, titles };
};

const SNAPSHOT_FN = () => {
  const products = [];
  const seen = new Set();
  document.querySelectorAll('.amazing-product--card, .smart-product--card, .related-product-container .card, .single-product-slider .card, .column-product-container .card, .sm-product-list-type-1, .story-product, .swiper-related-product-slider .card, .product-card').forEach(el => {
    const titleEl = el.querySelector('.product-title, .card-title, h3, h2, [class*="title"]');
    const title = (titleEl?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 150);
    const link = el.querySelector('a[href*="product"], a[href*="/p"], a');
    const href = link ? link.getAttribute('href') : null;
    if (!title || seen.has(title)) return;
    seen.add(title);
    const img = el.querySelector('img');
    const priceEls = Array.from(el.querySelectorAll('[class*="price"]')).map(p => ({ cls: String(p.className).slice(0, 60), text: (p.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60) }));
    const discountEl = el.querySelector('[class*="discount"], [class*="off"]');
    const avail = el.querySelector('[class*="unavailable"], [class*="stock"], [class*="namojood"]');
    products.push({
      title,
      url: href,
      image: img ? (img.currentSrc || img.src) : null,
      imageNatural: img ? { w: img.naturalWidth, h: img.naturalHeight } : null,
      prices: priceEls,
      discountText: discountEl ? (discountEl.textContent || '').trim().slice(0, 30) : null,
      availabilityText: avail ? (avail.textContent || '').trim().slice(0, 60) : null,
      cardClass: String(el.className).slice(0, 80),
    });
  });

  const categories = Array.from(document.querySelectorAll('[class*="category"] img, .category-item, [class*="categor"]')).slice(0, 60).map(el => ({
    text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    src: el.tagName === 'IMG' ? (el.currentSrc || el.src) : (el.querySelector('img') ? el.querySelector('img').currentSrc : null),
    href: el.closest('a') ? el.closest('a').getAttribute('href') : null,
    cls: String(el.className).slice(0, 60),
  })).filter(c => c.text || c.src);

  const banners = Array.from(document.querySelectorAll('.banner-middle-2th img, .banner-middle-1th img, .top-banner-section img, [class*="banner"] img, a > img[src*="banner"], [class*="Banner"] img')).slice(0, 30).map(img => ({
    src: img.currentSrc || img.src,
    natural: { w: img.naturalWidth, h: img.naturalHeight },
    rendered: { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height) },
    alt: img.alt || null,
    parentHref: img.closest('a') ? img.closest('a').getAttribute('href') : null,
    parentCls: String(img.parentElement.className).slice(0, 60),
  })).filter(b => b.src);

  const nav = Array.from(document.querySelectorAll('.page-header nav a, .page-header .menu a, .page-header a[href]')).slice(0, 40).map(a => ({
    text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50),
    href: a.getAttribute('href'),
    cls: String(a.className).slice(0, 50),
  })).filter(n => n.text);

  const footerLinks = Array.from(document.querySelectorAll('footer a')).slice(0, 60).map(a => ({
    text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    href: a.getAttribute('href'),
  })).filter(f => f.text);

  const brands = Array.from(document.querySelectorAll('.brand-list img, [class*="BrandList"] img, [class*="brand"] img')).slice(0, 40).map(img => ({
    src: img.currentSrc || img.src,
    alt: img.alt || null,
    natural: { w: img.naturalWidth, h: img.naturalHeight },
    rendered: { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height) },
    href: img.closest('a') ? img.closest('a').getAttribute('href') : null,
  })).filter(b => b.src);

  const stories = Array.from(document.querySelectorAll('.story-product, [class*="story"], [class*="Stories"]')).slice(0, 30).map(el => {
    const img = el.querySelector('img');
    return { text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60), src: img ? (img.currentSrc || img.src) : null, href: el.closest('a') ? el.closest('a').getAttribute('href') : null };
  }).filter(s => s.text || s.src);

  const blogs = Array.from(document.querySelectorAll('.blog-article-image-box-container article, .blog-article-image-box-container [class*="blog"], .blog-article-image-box-container .card')).slice(0, 12).map(el => ({
    text: (el.querySelector('h3, h2, [class*="title"]')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 120),
    img: el.querySelector('img') ? (el.querySelector('img').currentSrc || el.querySelector('img').src) : null,
    href: el.querySelector('a') ? el.querySelector('a').getAttribute('href') : null,
  })).filter(b => b.text || b.img);

  return { products, categories, banners, nav, footerLinks, brands, stories, blogs };
};

(async () => {
  const browser = await chromium.launch({ headless: true });

  // ================= per-viewport measurements =================
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.w, height: vp.h },
      deviceScaleFactor: vp.dsf,
      userAgent: vp.ua,
      locale: 'fa-IR', timezoneId: 'Asia/Tehran',
      hasTouch: vp.touch,
      isMobile: vp.touch && vp.w < 800,
    });
    const page = await ctx.newPage();
    try {
      await loadFully(page);
      const measurements = await page.evaluate(MEASURE_FN);
      const dir = path.join(OUT, 'measurements', vp.name.split('-')[0]);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, `${vp.name}-measurements.json`), JSON.stringify(measurements, null, 2));
      // per-viewport product-card geometry summary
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
      fs.writeFileSync(path.join(dir, `${vp.name}-cards.json`), JSON.stringify(cardsSummary, null, 2));
      console.log('[ok]', vp.name, 'pageHeight:', measurements.pageHeight, 'sections:', measurements.sections.length);
    } catch (e) {
      console.log('[fail]', vp.name, e.message.split('\n')[0]);
    }
    await ctx.close();
  }

  // ================= deep component analysis: desktop 1920 =================
  {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, userAgent: UA_DESKTOP, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
    const page = await ctx.newPage();
    await loadFully(page);

    const cardsDeep = await page.evaluate(CARD_FN);
    fs.writeFileSync(path.join(OUT, 'components/product-cards/desktop-card-analysis.json'), JSON.stringify(cardsDeep, null, 2));
    console.log('[ok] desktop card analysis, kinds:', Object.keys(cardsDeep.cards).filter(k => cardsDeep.cards[k].count > 0).join(', '));

    // header deep dive
    const headerDeep = await page.evaluate(() => {
      const det = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        return { cls: String(el.className).slice(0, 100), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { display: cs.display, position: cs.position, backgroundColor: cs.backgroundColor, boxShadow: cs.boxShadow, padding: cs.padding, borderRadius: cs.borderRadius, height: cs.height, top: cs.top, zIndex: cs.zIndex } };
      };
      const header = document.querySelector('.header-two');
      const pageHeader = document.querySelector('.page-header');
      const logo = pageHeader ? pageHeader.querySelector('img') : null;
      const search = pageHeader ? (pageHeader.querySelector('input[type="text"], input[type="search"], .search-input, input') || null) : null;
      const navLinks = pageHeader ? Array.from(pageHeader.querySelectorAll('nav a, ul a')).slice(0, 30).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: a.getAttribute('href'), cls: String(a.className).slice(0, 50), fontSize: getComputedStyle(a).fontSize })) : [];
      const icons = pageHeader ? Array.from(pageHeader.querySelectorAll('a[href*="cart"], a[href*="login"], a[href*="profile"], a[href*="compare"], a[href*="favorite"], .header-action, [class*="action"]')).slice(0, 12).map(a => ({ cls: String(a.className).slice(0, 60), href: a.getAttribute('href'), text: (a.textContent || '').trim().slice(0, 30), rect: (() => { const r = a.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() })) : [];
      const searchEl = document.querySelector('.top-banner-section');
      return {
        headerRoot: det(header),
        topBanner: searchEl ? { ...det(searchEl), text: (searchEl.textContent || '').trim().slice(0, 150), links: Array.from(searchEl.querySelectorAll('a')).map(a => ({ href: a.getAttribute('href'), text: (a.textContent || '').trim().slice(0, 80) })) } : null,
        pageHeader: det(pageHeader),
        logo: logo ? { src: logo.currentSrc || logo.src, natural: { w: logo.naturalWidth, h: logo.naturalHeight }, rendered: { w: +logo.getBoundingClientRect().width.toFixed(1), h: +logo.getBoundingClientRect().height.toFixed(1) } } : null,
        search: search ? { cls: String(search.className).slice(0, 80), placeholder: search.getAttribute('placeholder'), rect: (() => { const r = search.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })(), fontSize: getComputedStyle(search).fontSize, borderRadius: getComputedStyle(search).borderRadius, backgroundColor: getComputedStyle(search).backgroundColor } : null,
        navLinks,
        icons,
      };
    });
    fs.writeFileSync(path.join(OUT, 'components/header/desktop-header-analysis.json'), JSON.stringify(headerDeep, null, 2));
    console.log('[ok] desktop header analysis, navLinks:', headerDeep.navLinks.length);

    // sticky header behavior
    const sticky = await page.evaluate(async () => {
      const delay = (ms) => new Promise(r => setTimeout(r, ms));
      const before = document.querySelector('.header-two').getBoundingClientRect();
      window.scrollTo(0, 800); await delay(900);
      const after = document.querySelector('.header-two').getBoundingClientRect();
      const cls = String(document.querySelector('.header-two').className);
      const anySticky = Array.from(document.querySelectorAll('header, .page-header, .header-two')).map(e => ({ cls: String(e.className), position: getComputedStyle(e).position, top: getComputedStyle(e).top, rect: { y: +e.getBoundingClientRect().y.toFixed(1), h: +e.getBoundingClientRect().height.toFixed(1) } }));
      window.scrollTo(0, 0); await delay(500);
      return { beforeScrollY0: { y: +before.y.toFixed(1), h: +before.height.toFixed(1) }, afterScroll800: { y: +after.y.toFixed(1), h: +after.height.toFixed(1), cls }, allHeaders: anySticky };
    });
    fs.writeFileSync(path.join(OUT, 'behavior/sticky-elements.json'), JSON.stringify(sticky, null, 2));
    console.log('[ok] sticky behavior captured');

    // sliders deep config
    const sliders = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.swiper-container, .swiper').forEach((sw, i) => {
        const wrap = sw.querySelector('.swiper-wrapper');
        const slides = sw.querySelectorAll('.swiper-slide');
        const params = sw.swiper ? sw.swiper.params : null;
        const r = sw.getBoundingClientRect();
        out.push({
          index: i,
          cls: String(sw.className).slice(0, 90),
          rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
          slideCount: slides.length,
          slideWidth: slides[0] ? +slides[0].getBoundingClientRect().width.toFixed(1) : null,
          slideGap: (slides.length > 1 && params && params.spaceBetween) ? params.spaceBetween : (slides.length > 1 ? +(slides[1].getBoundingClientRect().x - (slides[0].getBoundingClientRect().x + slides[0].getBoundingClientRect().width)).toFixed(1) : null),
          hasPagination: !!sw.querySelector('.swiper-pagination'),
          hasNavNext: !!sw.querySelector('.swiper-button-next'),
          hasNavPrev: !!sw.querySelector('.swiper-button-prev'),
          hasScrollbar: !!sw.querySelector('.swiper-scrollbar'),
          libraryParams: params ? { slidesPerView: params.slidesPerView, spaceBetween: params.spaceBetween, loop: params.loop, autoplay: params.autoplay && params.autoplay.delay, speed: params.speed, direction: params.direction, effect: params.effect, breakpoints: params.breakpoints || null, freeMode: !!params.freeMode, watchSlidesProgress: !!params.watchSlidesProgress } : null,
        });
      });
      return out;
    });
    fs.writeFileSync(path.join(OUT, 'behavior/sliders.json'), JSON.stringify(sliders, null, 2));
    console.log('[ok] sliders found:', sliders.length);

    // banners detail
    const bannersDeep = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.banner-middle-2th, .banner-middle-1th, .top-banner-section').forEach(b => {
        const imgs = Array.from(b.querySelectorAll('img, a')).map(x => {
          const r = x.getBoundingClientRect();
          return { tag: x.tagName, src: x.tagName === 'IMG' ? (x.currentSrc || x.src) : null, href: x.getAttribute('href'), w: +r.width.toFixed(1), h: +r.height.toFixed(1), natural: x.tagName === 'IMG' ? { w: x.naturalWidth, h: x.naturalHeight } : null, cls: String(x.className).slice(0, 60) };
        });
        out.push({ cls: String(b.className).slice(0, 80), rect: (() => { const r = b.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })(), children: imgs });
      });
      return out;
    });
    fs.writeFileSync(path.join(OUT, 'components/banners/banners-analysis.json'), JSON.stringify(bannersDeep, null, 2));

    // footer deep
    const footerDeep = await page.evaluate(() => {
      const f = document.querySelector('footer');
      if (!f) return null;
      const r = f.getBoundingClientRect();
      const links = Array.from(f.querySelectorAll('a')).slice(0, 50).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60), href: a.getAttribute('href') }));
      const imgs = Array.from(f.querySelectorAll('img')).map(img => ({ src: img.currentSrc || img.src, alt: img.alt, w: +img.getBoundingClientRect().width.toFixed(1), h: +img.getBoundingClientRect().height.toFixed(1) }));
      return {
        cls: String(f.className).slice(0, 100),
        rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1), y: +(r.y + window.scrollY).toFixed(1) },
        backgroundColor: getComputedStyle(f).backgroundColor,
        color: getComputedStyle(f).color,
        links, imgs,
        headings: Array.from(f.querySelectorAll('h3, h4, h5, [class*="title"]')).map(h => ({ text: (h.textContent || '').trim().slice(0, 60), fontSize: getComputedStyle(h).fontSize, fontWeight: getComputedStyle(h).fontWeight })),
        socialIcons: Array.from(f.querySelectorAll('a[href*="instagram"], a[href*="telegram"], a[href*="whatsapp"], a[href*="aparat"], a[href*="linkedin"], a[href*="twitter"], a[href*="youtube"]')).map(a => ({ href: a.getAttribute('href'), cls: String(a.className).slice(0, 60) })),
        text: (f.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 800),
      };
    });
    fs.writeFileSync(path.join(OUT, 'components/footer/footer-analysis.json'), JSON.stringify(footerDeep, null, 2));

    // categories + trust sections deep (section 4 = لوازم مصرفی خودرو)
    const catsDeep = await page.evaluate(() => {
      const sec = Array.from(document.querySelectorAll('.page-content > div'))[4];
      if (!sec) return null;
      const items = Array.from(sec.querySelectorAll('a, [class*="simple"]')).slice(0, 40).map(el => {
        const img = el.querySelector('img') || (el.tagName === 'IMG' ? el : null);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70),
          text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50),
          href: el.getAttribute ? el.getAttribute('href') : null,
          img: img ? { src: img.currentSrc || img.src, natural: { w: img.naturalWidth, h: img.naturalHeight } } : null,
          rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
        };
      }).filter(x => x.img || x.text);
      return { sectionCls: String(sec.className).slice(0, 80), items };
    });
    fs.writeFileSync(path.join(OUT, 'components/categories/categories-analysis.json'), JSON.stringify(catsDeep, null, 2));

    // content snapshot
    const snapshot = await page.evaluate(SNAPSHOT_FN);
    fs.writeFileSync(path.join(OUT, 'data/homepage-snapshot.json'), JSON.stringify({
      extractedAt: new Date().toISOString(), viewport: '1920x1080', ...snapshot,
    }, null, 2));
    console.log('[ok] snapshot: products', snapshot.products.length, '| categories', snapshot.categories.length, '| banners', snapshot.banners.length, '| brands', snapshot.brands.length, '| stories', snapshot.stories.length, '| blogs', snapshot.blogs.length);

    fs.writeFileSync(path.join(OUT, 'data/navigation.json'), JSON.stringify({ nav: snapshot.nav, footerLinks: snapshot.footerLinks }, null, 2));

    await ctx.close();
  }

  // ================= deep component analysis: mobile 390 =================
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, userAgent: UA_MOBILE, locale: 'fa-IR', timezoneId: 'Asia/Tehran', hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await loadFully(page);

    const cardsDeepM = await page.evaluate(CARD_FN);
    fs.writeFileSync(path.join(OUT, 'components/product-cards/mobile-card-analysis.json'), JSON.stringify(cardsDeepM, null, 2));

    const mobileHeader = await page.evaluate(() => {
      const ph = document.querySelector('.page-header-responsive');
      const det = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        return { cls: String(el.className).slice(0, 100), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { display: cs.display, position: cs.position, backgroundColor: cs.backgroundColor, padding: cs.padding, boxShadow: cs.boxShadow } };
      };
      const icons = ph ? Array.from(ph.querySelectorAll('a, button, i, svg')).slice(0, 20).map(el => ({ tag: el.tagName.toLowerCase(), cls: String(el.className.baseVal !== undefined ? el.className.baseVal : el.className).slice(0, 60), href: el.getAttribute ? el.getAttribute('href') : null, rect: (() => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() })) : [];
      const bottomNav = document.querySelector('[class*="bottom-nav"], [class*="mobile-bottom"], nav[class*="fixed"]');
      return { responsiveHeader: det(ph), icons, bottomNav: bottomNav ? det(bottomNav) : null };
    });
    fs.writeFileSync(path.join(OUT, 'components/header/mobile-header-analysis.json'), JSON.stringify(mobileHeader, null, 2));

    const snapshotM = await page.evaluate(SNAPSHOT_FN);
    fs.writeFileSync(path.join(OUT, 'data/homepage-snapshot-mobile.json'), JSON.stringify({
      extractedAt: new Date().toISOString(), viewport: '390x844', ...snapshotM,
    }, null, 2));
    console.log('[ok] mobile analysis done, products:', snapshotM.products.length);
    await ctx.close();
  }

  await browser.close();
  console.log('[done] measurements + components + snapshot complete');
})();
