/**
 * VIMASHOP EXTRACTION — Phase 08
 * Asset collection: all images on homepage (logos, products, categories,
 * banners, brands, stories, blog) downloaded with manifest + SHA-256.
 * Run: NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-assets.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BASE = 'https://car.vimascript.ir/';
const OUT = path.resolve(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

const MAX_PER_GROUP = 25;

async function main() {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, userAgent: UA, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await delay(80); }
    window.scrollTo(0, 0); await delay(400);
  });

  const groups = await page.evaluate((MAX) => {
    const collect = (sel, group, limit) => {
      const out = [];
      document.querySelectorAll(sel).forEach(el => {
        if (out.length >= limit) return;
        const img = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (!img) return;
        const src = img.currentSrc || img.src;
        if (!src) return;
        const r = img.getBoundingClientRect();
        out.push({
          group,
          url: src,
          alt: img.alt || null,
          natural: { w: img.naturalWidth, h: img.naturalHeight },
          rendered: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
          contextCls: String(el.className).slice(0, 70),
          href: (el.closest('a') ? el.closest('a').getAttribute('href') : null),
        });
      });
      return out;
    };
    return [
      ...collect('.page-header img, footer img', 'logo', 10),
      ...collect('.swiper-main-slider img, [class*="main-slider"] img', 'banner-hero', 8),
      ...collect('.banner-middle-2th img, .banner-middle-1th img, .top-banner-section img', 'banner-middle', 10),
      ...collect('.amazing-product--card img, .smart-product--card img, .related-product-container .card img, .single-product-slider .card img, .column-product-container .card img, .sm-product-list-type-1 img, .story-product img', 'product', MAX),
      ...collect('.swiper-categories-slider img, [class*="category"] img', 'category', MAX),
      ...collect('.swiper-brands-slider img, [class*="BrandList"] img, [class*="brand"] img', 'brand', MAX),
      ...collect('.swiper-stories-slider img, [class*="story"] img', 'story', MAX),
      ...collect('.blog-article-image-box-container img, [class*="article"] img', 'blog', 12),
      ...collect('img[src*="trust"], img[src*="enamad"], img[src*="samandehi"], footer img[src*="logo"], footer a > img', 'trust-badge', 12),
    ];
  }, MAX_PER_GROUP);

  // dedupe by url within all groups
  const seen = new Set();
  const manifest = [];
  const dirMap = {
    logo: 'assets/logos', 'banner-hero': 'assets/banners', 'banner-middle': 'assets/banners',
    product: 'assets/product-images', category: 'assets/category-images', brand: 'assets/logos',
    story: 'assets/product-images', blog: 'assets/product-images', 'trust-badge': 'assets/logos',
  };

  for (const g of groups) {
    const key = g.group + '|' + g.url;
    if (seen.has(key)) continue;
    seen.add(key);
    const dir = path.join(OUT, dirMap[g.group] || 'assets/misc');
    fs.mkdirSync(dir, { recursive: true });
    const fname = g.url.split('/').pop().split('?')[0] || (g.group + '-' + manifest.length + '.webp');
    const dest = path.join(dir, fname);
    if (!fs.existsSync(dest)) {
      try {
        const resp = await ctx.request.get(g.url, { timeout: 60000 });
        const buf = Buffer.from(await resp.body());
        if (buf.length < 200) throw new Error('too small: ' + buf.length + ' bytes (challenge page)');
        fs.writeFileSync(dest, buf);
        g.downloaded = { file: path.relative(OUT, dest), bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
        console.log('[dl]', g.group, fname, buf.length);
      } catch (e) {
        g.error = e.message.split('\n')[0];
        console.log('[fail]', g.group, fname, g.error);
      }
    }
    delete g.group_key;
    manifest.push(g);
  }

  fs.writeFileSync(path.join(OUT, 'assets/asset-manifest.json'), JSON.stringify({
    extractedAt: new Date().toISOString(),
    source: BASE,
    totalUnique: manifest.length,
    items: manifest,
  }, null, 2));
  console.log('[done] manifest items:', manifest.length);
  await browser.close();
}

main().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
