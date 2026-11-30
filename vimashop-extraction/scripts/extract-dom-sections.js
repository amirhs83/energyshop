/**
 * Extract each page-content section's outerHTML into dom-sections/.
 * Run: NODE_PATH=... node extract-dom-sections.js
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
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {});
  await page.evaluate(async () => {
    const delay = (ms) => new Promise(r => setTimeout(r, ms));
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await delay(80); }
    window.scrollTo(0, 0); await delay(400);
  });

  const sections = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.page-content > div')).map((c, i) => ({
      order: i,
      classes: String(c.className),
      html: c.outerHTML,
    }));
  });
  const headerHtml = await page.evaluate(() => document.querySelector('.header-two')?.outerHTML || '');
  const footerHtml = await page.evaluate(() => document.querySelector('footer')?.outerHTML || '');
  const floatingHtml = await page.evaluate(() => document.querySelector('.support-floating-button')?.outerHTML || '');
  const bottomNavHtml = await page.evaluate(() => document.querySelector('.bottom-navigation-bar')?.outerHTML || '');

  const dir = path.join(OUT, 'source/dom-sections');
  fs.mkdirSync(dir, { recursive: true });
  sections.forEach(s => {
    const tag = s.classes.split(' ').filter(Boolean).slice(0, 3).join('-').replace(/[^\w\u0600-\u06FF-]/g, '') || 'section';
    fs.writeFileSync(path.join(dir, `section-${String(s.order).padStart(2, '0')}-${tag.slice(0, 40)}.html`), `<!-- section order: ${s.order} | classes: ${s.classes} -->\n` + s.html);
  });
  fs.writeFileSync(path.join(dir, '00-header-two.html'), headerHtml);
  fs.writeFileSync(path.join(dir, '99-footer.html'), footerHtml);
  if (floatingHtml) fs.writeFileSync(path.join(dir, '98-support-floating-button.html'), floatingHtml);
  if (bottomNavHtml) fs.writeFileSync(path.join(dir, '97-bottom-navigation-bar.html'), bottomNavHtml);

  console.log('[done] dom sections:', sections.length + 4);
  await browser.close();
})().catch(e => { console.error('[fatal]', e.message.split('\n')[0]); process.exit(1); });
