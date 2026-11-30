/**
 * VimaShop Stage 3 — Data extraction script
 * Parses the reference DOM section files (Stage 1 evidence) into typed
 * TypeScript data modules with local asset URLs (asset-map.json).
 * Run: bun run scripts/extract-data.ts
 */
import * as fs from "fs";
import * as path from "path";
import * as cheerio from "cheerio";

const ROOT = "/home/z/my-project";
const DOM_DIR = path.join(ROOT, "vimashop-extraction/source/dom-sections");
const OUT_DIR = path.join(ROOT, "src/data");
const ASSET_MAP = JSON.parse(
  fs.readFileSync(path.join(ROOT, "vimashop-architecture/traceability/asset-map.json"), "utf8"),
);

/* ---------------- URL → local asset mapping ---------------- */
const urlToLocal = new Map<string, string>();
for (const item of ASSET_MAP.items as Array<{ url: string; localPath: string }>) {
  if (item.localPath) {
    const pub = item.localPath.replace(/^public/, "");
    if (!urlToLocal.has(item.url)) urlToLocal.set(item.url, pub);
  }
}
// manually provisioned assets (fetched during Stage 3 preflight)
urlToLocal.set("https://car.vimascript.ir/img/temp/01.png", "/img/temp/01.png");
urlToLocal.set("https://car.vimascript.ir/img/temp/02.png", "/img/temp/02.png");
urlToLocal.set("https://car.vimascript.ir/img/temp/03.png", "/img/temp/03.png");
urlToLocal.set("https://car.vimascript.ir/img/temp/store-logo.png", "/img/temp/store-logo.png");

function localUrl(src: string | null | undefined): string | null {
  if (!src) return null;
  const abs = src.startsWith("http") ? src : `https://car.vimascript.ir${src}`;
  const hit = urlToLocal.get(abs);
  if (hit && fs.existsSync(path.join(ROOT, "public", hit))) return hit;
  // fallback: try basename across known folders
  const base = abs.split("/").pop()!;
  for (const folder of ["banners", "category-images", "logos", "product-images"]) {
    const candidate = `/assets/${folder}/${base}`;
    if (fs.existsSync(path.join(ROOT, "public", candidate))) return candidate;
  }
  console.warn("  !! asset not available locally — keeping absolute URL:", abs);
  return abs; // keep original absolute URL (client fetches from reference; documented)
}

/* ---------------- shared helpers ---------------- */
interface PriceSpan {
  cls: string;
  text: string;
}

interface ExtractedProduct {
  title: string;
  url: string | null;
  image: string | null;
  prices: PriceSpan[];
  discountText: string | null;
  discountCls: string | null;
  rating: string | null;
  colors: string[];
  specialBadge: boolean;
  countdown: boolean;
  variant: string;
}

function toRelative(href: string | null | undefined): string | null {
  if (!href) return null;
  if (href.startsWith("https://car.vimascript.ir")) return href.slice("https://car.vimascript.ir".length) || "/";
  if (href.startsWith("/")) return href;
  return href;
}

function parseCardProduct($: cheerio.CheerioAPI, el: cheerio.Element, variant: string): ExtractedProduct {
  const $el = $(el);
  const titleEl = $el.find("h3.product-title a, h3.product--title a, h3 a, h2.product--title a").first();
  const title =
    titleEl.attr("title") ||
    titleEl.text().trim() ||
    $el.find("h3").first().text().trim() ||
    $el.find("h2").first().text().trim();
  const url = toRelative(titleEl.attr("href") || $el.find("a.product--link, a.product-link").attr("href") || null);
  const imgEl = $el.find("img").first();
  const image = localUrl(imgEl.attr("src"));
  const prices: PriceSpan[] = [];
  $el.find("span.product-price-now, span.product-price-old, span.product-price").each((_, p) => {
    const $p = $(p);
    const text = $p.clone().children().remove().end().text().trim();
    if (text) prices.push({ cls: $p.attr("class") || "", text });
  });
  const discountEl = $el.find(".discount-percent").first();
  const rating = $el.find(".product-rating-average").first().clone().children().remove().end().text().trim() || null;
  const colors: Array<{ value: string; title?: string }> = [];
  $el.find(".product-colors li, ul.rp-colors li").each((_, li) => {
    const $li = $(li);
    const bg = $li.attr("style")?.match(/background-color:\s*([^;]+)/)?.[1];
    if (bg) colors.push({ value: bg.trim(), title: $li.attr("title") });
  });
  const specialBadge = $el.find(".has-discount").length > 0;
  const countdown = $el.find(".countdown-timer").length > 0;
  return {
    title,
    url,
    image,
    prices,
    discountText: discountEl.length ? discountEl.clone().children().remove().end().text().trim() : null,
    discountCls: discountEl.attr("class") || null,
    rating,
    colors,
    specialBadge,
    countdown,
    variant,
  };
}

function load(file: string): cheerio.CheerioAPI {
  const html = fs.readFileSync(path.join(DOM_DIR, file), "utf8");
  return cheerio.load(html);
}

/* ---------------- per-section parsers ---------------- */
const result: Record<string, unknown> = {};

/* S00 — stories (14 unique from stories-dedup.json) */
{
  const dedup = JSON.parse(
    fs.readFileSync(path.join(ROOT, "vimashop-architecture/supplemental-extraction/stories-dedup.json"), "utf8"),
  );
  result.stories = dedup.stories.map((s: { text: string; src: string; href: string | null }) => ({
    text: s.text,
    image: localUrl(s.src),
    href: toRelative(s.href),
  }));
}

/* S01 — hero slides + instant offers list (sm-product-list) */
{
  const $ = load("section-01-container.html");
  const slides: Array<{ image: string; alt: string; href: string | null }> = [];
  $(".swiper-main-slider .swiper-slide").each((_, el) => {
    const a = $(el).find("a").first();
    const bgEl = $(el).find("div.image").first();
    const imgSrc = bgEl.attr("style")?.match(/url\("?([^")]+)"?\)/)?.[1] || $(el).find("img").attr("src");
    const alt = $(el).find("img").attr("alt") || "";
    slides.push({ image: localUrl(imgSrc)!, alt, href: toRelative(a.attr("href")) });
  });
  result.heroSlides = slides;

  const offers: ExtractedProduct[] = [];
  $(".sm-product-list-type-1 .product--body").each((_, el) => {
    const $el = $(el);
    const h2 = $el.find("h2.product--title").first();
    const title = h2.text().trim();
    const url = toRelative($el.find("a.product--link").attr("href") || $el.find("a").first().attr("href") || null);
    const image = localUrl($el.find("img.product--img").attr("src"));
    const priceNow = $el.find(".product--price span").first().text().trim();
    const priceOld = $el.find(".product-price-old").text().trim();
    const prices: PriceSpan[] = [];
    if (priceOld) prices.push({ cls: "product-price-old fs-9 lts-05", text: priceOld });
    if (priceNow) prices.push({ cls: "product-price-now lts-05", text: priceNow });
    offers.push({ title, url, image, prices, discountText: null, discountCls: null, rating: null, colors: [], specialBadge: false, countdown: false, variant: "V6" });
  });
  result.instantOffers = offers;

  const headerText = $(".sm-product-list-type-1--header span.lts-05").first().text().trim();
  const headerSub = $(".sm-product-list-type-1--header span.fw-light").text().trim();
  const moreHref = toRelative($(".sm-product-list-type-1--header a.badge").attr("href"));
  result.instantOffersHeader = { title: headerText, subtitle: headerSub, moreHref };
}

/* S02 + S06 — banners */
{
  const $2 = load("section-02-container-banner-middle-2th.html");
  const doubleBanners: Array<{ image: string | null; alt: string; href: string | null }> = [];
  $2(".banner-middle-2th .row > div").each((_, el) => {
    const a = $2(el).find("a").first();
    const img = $2(el).find("img");
    doubleBanners.push({
      image: localUrl(img.attr("src")),
      alt: img.attr("alt") || "",
      href: toRelative(a.attr("href")),
    });
  });
  result.doubleBanners = doubleBanners;

  const $6 = load("section-06-container-banner-middle-1th.html");
  const desktop = $6("img.d-none.d-sm-block");
  const mobile = $6("img.d-block.d-sm-none");
  const a = $6(".banner-middle-1th a").first();
  result.singleBanner = {
    desktop: { image: localUrl(desktop.attr("src")), alt: desktop.attr("alt") || "" },
    mobile: { image: localUrl(mobile.attr("src")), alt: mobile.attr("alt") || "" },
    href: toRelative(a.attr("href")),
  };
}

/* Amazing offers S03 / S10 / S13 */
function parseAmazing(file: string, sectionId: string) {
  const $ = load(file);
  const containerId = $(".amazing-product-container").attr("id") || "";
  const controllerImg = $(".amazing-product--controller img").first();
  const label = $(".amazing-product--controller span.label").text().trim();
  const viewAllHref = toRelative($(".amazing-product--controller a.btn").attr("href"));
  const bg = $(".amazing-product--card").attr("style")?.match(/background-color:\s*([^;]+)/)?.[1]?.trim() || null;
  const products: ExtractedProduct[] = [];
  $(".swiper-amazing-product-slider .swiper-slide > .card.product, .swiper-amazing-product-slider .swiper-slide > .card").each(
    (_, el) => products.push(parseCardProduct($, el, "V1")),
  );
  const sliderId = $(".swiper-amazing-product-slider").attr("class")?.match(/swiper-amazing-product-slider-(\d+)/)?.[1] || "";
  return { sectionId, containerId, sliderRef: sliderId, controllerImage: localUrl(controllerImg.attr("src")), controllerAlt: controllerImg.attr("alt") || "", label, viewAllHref, bg, products, slides: products.length };
}

result.amazing1 = parseAmazing("section-03-container-amazing-product-container.html", "S03");
result.amazing2 = parseAmazing("section-10-container-amazing-product-container.html", "S10");
result.amazing3 = parseAmazing("section-13-container-amazing-product-container.html", "S13");

/* S04 — categories */
{
  const $ = load("section-04-container.html");
  const cats: Array<{ text: string; image: string; href: string | null }> = [];
  $(".swiper-categories-slider .swiper-slide").each((_, el) => {
    const img = $(el).find("img.product-simple--img");
    const a = $(el).find("a.product-simple--link");
    const text = $(el).find("h3.product-simple--title").text().trim();
    cats.push({ text, image: localUrl(img.attr("src"))!, href: toRelative(a.attr("href")) });
  });
  result.categories = cats;
  result.categoriesHeader = $(".swiper-categories-slider--header > span").first().text().trim();
}

/* S05 + S14 — related product grids */
function parseRelatedGrid(file: string, sectionId: string) {
  const $ = load(file);
  const title = $(".related-product--header .header-title-wrapper > span").first().text().trim();
  const moreHref = toRelative($(".related-product--header a.link").attr("href"));
  const containerId = $(".related-product-container").closest(".container").attr("id") || "";
  const products: ExtractedProduct[] = [];
  $(".swiper-related-product-slider .swiper-slide > .card.product").each((_, el) =>
    products.push(parseCardProduct($, el, "V3")),
  );
  const sliderRef = $(".swiper-related-product-slider").attr("class")?.match(/swiper-related-product-slider-(\d+)/)?.[1] || null;
  return { sectionId, containerId, title, moreHref, products, sliderRef, count: products.length };
}
result.relatedGrid1 = parseRelatedGrid("section-05-container.html", "S05");
result.relatedGrid2 = parseRelatedGrid("section-14-container.html", "S14");

/* S07 — smart products */
{
  const $ = load("section-07-container-smart-product-container.html");
  const groups: Array<{ title: string; description: string; moreHref: string | null; products: ExtractedProduct[] }> = [];
  $(".swiper-smart-product-slider .swiper-slide.card").each((_, el) => {
    const $slide = $(el);
    const title = $slide.find(".smart-product--title").text().trim();
    const description = $slide.find(".smart-product--description").text().trim();
    const moreHref = toRelative($slide.find("a.badge").attr("href"));
    const products: ExtractedProduct[] = [];
    $slide.find(".product-square").each((_, sq) => products.push(parseCardProduct($, sq, "V2")));
    groups.push({ title, description, moreHref, products });
  });
  result.smartGroups = groups;
}

/* S08 — timed offers (rp-*) */
{
  const $ = load("section-08-container.html");
  const title = $(".rp-title").clone().children().remove().end().text().trim();
  const moreHref = toRelative($(".rp-more").attr("href"));
  const products: ExtractedProduct[] = [];
  $(".swiper-related-product-slider-487291 .swiper-slide").each((_, el) => {
    const $el = $(el);
    const link = $el.find("h3.rp-product-title a").first();
    const titleTxt = link.text().trim();
    const url = toRelative(link.attr("href") || $el.find("a.rp-link").attr("href") || null);
    const image = localUrl($el.find("img").first().attr("src"));
    const priceNow = $el.find(".rp-price-now").clone().children().remove().end().text().trim();
    const priceNowUnit = $el.find(".rp-price-now small").text().trim();
    const priceOld = $el.find(".rp-price-old").text().trim();
    const discount = $el.find(".rp-discount").clone().children().remove().end().text().trim();
    const rating = $el.find(".rp-rating").clone().children().remove().end().text().trim() || null;
    const colors: Array<{ value: string; title?: string }> = [];
    $el.find("ul.rp-colors li").each((__, li) => {
      const bg = $(li).attr("style")?.match(/background-color:\s*([^;]+)/)?.[1];
      if (bg) colors.push({ value: bg.trim(), title: $(li).attr("title") });
    });
    const prices: PriceSpan[] = [];
    if (priceOld) prices.push({ cls: "rp-price-old", text: priceOld });
    if (priceNow) prices.push({ cls: "rp-price-now", text: priceNow + (priceNowUnit ? ` ${priceNowUnit}` : "") });
    products.push({ title: titleTxt, url, image, prices, discountText: discount || null, discountCls: discount ? "rp-discount" : null, rating, colors, specialBadge: false, countdown: false, variant: "V3-rp" });
  });
  result.timedOffers = { sectionId: "S08", containerId: $(".container").first().attr("id") || "", title, moreHref, products, count: products.length };
}

/* S09 + S12 — column products */
function parseColumns(file: string, sectionId: string) {
  const $ = load(file);
  const title = $(".product-list-header--title span.text").first().text().trim();
  const subtitle = $(".product-list-header--title span.text-gray").text().trim();
  const moreHref = toRelative($(".product-list-header--more").attr("href"));
  const headerIcon = $(".product-list-header--title span.icon i").attr("class") || "";
  const products: ExtractedProduct[] = [];
  $(".column-product .card.product-horizontal").each((_, el) => {
    const $el = $(el);
    const link = $el.find("h3 a").first();
    const titleTxt = link.text().trim();
    const url = toRelative(link.attr("href") || $el.find("a.product--link").attr("href") || null);
    const image = localUrl($el.find("img").first().attr("src"));
    const priceNow = $el.find(".product-price-now").clone().children().remove().end().text().trim();
    const rating = $el.find(".product-rating-average").clone().children().remove().end().text().trim() || null;
    const colors: Array<{ value: string; title?: string }> = [];
    $el.find(".product-colors li").each((__, li) => {
      const bg = $(li).attr("style")?.match(/background-color:\s*([^;]+)/)?.[1];
      if (bg) colors.push({ value: bg.trim(), title: $(li).attr("title") });
    });
    const prices: PriceSpan[] = [];
    if (priceNow) prices.push({ cls: "product-price-now lts-05", text: priceNow });
    products.push({ title: titleTxt, url, image, prices, discountText: null, discountCls: null, rating, colors, specialBadge: false, countdown: false, variant: "V7" });
  });
  return { sectionId, containerId: $(".column-product-container").attr("id") || "", title, subtitle, moreHref, headerIcon, products, count: products.length };
}
result.columns1 = parseColumns("section-09-container-column-product-container.html", "S09");
result.columns2 = parseColumns("section-12-container-column-product-container.html", "S12");

/* S11 — single product slider */
{
  const $ = load("section-11-container.html");
  const title = $(".single-product-slider--header .related-product-title").text().trim();
  const moreHref = toRelative($(".single-product-slider--header a.product-list-header--more").attr("href"));
  const products: ExtractedProduct[] = [];
  $(".swiper-related-product-slider-672837 .swiper-slide > .card.product").each((_, el) =>
    products.push(parseCardProduct($, el, "V4")),
  );
  const sliderId = $(".swiper-related-product-slider-672837").attr("class")?.match(/swiper-related-product-slider-(\d+)/)?.[1] || "";
  result.singleProductSlider = { sectionId: "S11", title, moreHref, products, sliderRef: sliderId, count: products.length };
}

/* S15 — blog articles */
{
  const $ = load("section-15-container-blog-article-image-box-contain.html");
  const headerTitle = $(".blog-article-image-box--header .title").text().trim();
  const moreHref = toRelative($(".blog-article-image-box--header a.more").attr("href"));
  const articles: Array<{
    title: string;
    image: string | null;
    href: string | null;
    authorName: string | null;
    authorAvatar: string | null;
    authorHref: string | null;
    date: string | null;
    categoryText: string | null;
    categoryHref: string | null;
  }> = [];
  $("[class*=\"swiper-normal-article-slider\"] .swiper-slide").each((_, el) => {
    const $el = $(el);
    const img = $el.find("img.article-image--center-crop");
    const link = $el.find("a.article-link").first();
    const titleEl = $el.find("h3.article-title a").first();
    const avatar = $el.find("img.article--meta-avatar").first();
    const username = $el.find("a.article--meta-username").first();
    const date = $el.find("ul.article-meta span.date").first();
    const catBadge = $el.find("span.category-badge a").first();
    articles.push({
      title: titleEl.text().trim() || img.attr("alt") || "",
      image: localUrl(img.attr("src")),
      href: toRelative(link.attr("href") || titleEl.attr("href") || $el.find("a").first().attr("href")),
      authorName: username.text().trim() || avatar.attr("alt") || null,
      authorAvatar: localUrl(avatar.attr("src")),
      authorHref: toRelative(username.attr("href")),
      date: date.text().trim() || null,
      categoryText: catBadge.text().trim() || null,
      categoryHref: toRelative(catBadge.attr("href")),
    });
  });
  result.blog = { headerTitle, moreHref, articles, count: articles.length };
}

/* S16 — brands */
{
  const $ = load("section-16-container.html");
  const headerTitle = $(".brands-widget__title").text().trim();
  const subtitle = $(".brands-widget__subtitle").text().trim();
  const brands: Array<{ name: string; image: string; href: string | null }> = [];
  $(".swiper-brands-slider .swiper-slide").each((_, el) => {
    const img = $(el).find("img.brands-widget__img");
    const a = $(el).find("a.brands-widget__item");
    brands.push({
      name: $(el).find(".brands-widget__name").text().trim() || img.attr("alt") || "",
      image: localUrl(img.attr("src"))!,
      href: toRelative(a.attr("href")),
    });
  });
  result.brands = { headerTitle, subtitle, brands, count: brands.length };
}

/* Header navigation (vertical menu with mega menus + main nav + popular searches) */
{
  const $ = load("00-header-two.html");

  const verticalItems: Array<{ text: string; href: string | null; children: Array<{ text: string; href: string | null; children: Array<{ text: string; href: string | null }> }> }> = [];
  $(".vertical-menu-items > ul > li.vertical-menu-item").each((_, li) => {
    const $li = $(li);
    const a = $li.find("a.with-child, a").first();
    const children: Array<{ text: string; href: string | null; children: Array<{ text: string; href: string | null }> }> = [];
    $li.find(".mega-menu-items > ul > li.mega-menu-item").each((__, mi) => {
      const $mi = $(mi);
      const mLink = $mi.find("a").first();
      const finals: Array<{ text: string; href: string | null }> = [];
      $mi.find(".mega-menu-final-items li a").each((___, fa) => {
        finals.push({ text: $(fa).text().trim(), href: toRelative($(fa).attr("href")) });
      });
      children.push({ text: mLink.text().trim(), href: toRelative(mLink.attr("href")), children: finals });
    });
    verticalItems.push({ text: a.text().trim(), href: toRelative(a.attr("href")), children });
  });

  const mainNav: Array<{ text: string; href: string | null }> = [];
  $(".page-header--bottom ul.nav > li > a").each((_, a) => {
    mainNav.push({ text: $(a).text().trim(), href: toRelative($(a).attr("href")) });
  });

  const popularSearches: Array<{ text: string; href: string | null }> = [];
  $(".similar-search li a").each((_, a) => {
    popularSearches.push({ text: $(a).text().trim(), href: toRelative($(a).attr("href")) });
  });

  const historyProducts: Array<{ title: string; image: string; price: string; href: string | null }> = [];
  $(".search-dropdown .history .swiper-history-product-list .swiper-slide").each((_, el) => {
    const first = $(el).find(".sm-product-container").first();
    const h = first.find("h4 a").first();
    historyProducts.push({
      title: h.text().trim(),
      image: localUrl(first.find("img").attr("src"))!,
      price: first.find("span").first().clone().children().remove().end().text().trim(),
      href: toRelative(h.attr("href")),
    });
  });

  result.navigation = { verticalItems, mainNav, popularSearches, historyProducts };
}

/* Footer content */
{
  const $ = load("99-footer.html");
  const about = $("p.ft-about").text().trim();
  const address = $("p.address-text").text().trim();
  const slogan = $("span.ft-slogan").text().trim();
  const phone = $("a.ft-phone").attr("href") || "";
  const columns: Array<{ title: string; icon: string | null; links: Array<{ text: string; href: string | null }> }> = [];
  $(".ft-cols > div").each((_, col) => {
    const $col = $(col);
    const titleEl = $col.find(".ft-title span").first();
    const icon = $col.find(".ft-title i").attr("class") || null;
    const links: Array<{ text: string; href: string | null }> = [];
    $col.find(".ft-links li a").each((__, a) => links.push({ text: $(a).text().trim(), href: toRelative($(a).attr("href")) }));
    if (titleEl.length) columns.push({ title: titleEl.text().trim(), icon, links });
  });
  const badges: Array<{ image: string; alt: string }> = [];
  $(".ft-perm__box img").each((_, img) => badges.push({ image: localUrl($(img).attr("src"))!, alt: $(img).attr("alt") || "" }));
  const socials: Array<{ href: string; icon: string }> = [];
  $(".ft-social li a").each((_, a) => {
    const icon = $(a).find("i").attr("class") || "";
    if ($(a).attr("href")) socials.push({ href: $(a).attr("href")!, icon });
  });
  result.footer = { about, address, slogan, phone, columns, badges, socials };
}

/* Campaign banners (from 00-header-two.html) */
{
  const $ = load("00-header-two.html");
  const d = $("div.top-banner-section.d-md-block.d-none img");
  const m = $("div.top-banner-section.d-md-none img");
  const aD = d.closest("a");
  result.campaign = {
    desktop: { image: localUrl(d.attr("src"))!, alt: d.attr("alt") || "", href: toRelative(aD.attr("href")) },
    mobile: { image: localUrl(m.attr("src"))!, alt: m.attr("alt") || "", href: toRelative(m.closest("a").attr("href")) },
  };
}

/* Logos */
result.logo = localUrl("https://car.vimascript.ir/media/library/2025-01-11/1/file.1736631603.77232.webp");

/* ---------------- write output ---------------- */
fs.mkdirSync(OUT_DIR, { recursive: true });
const out = path.join(OUT_DIR, "reference-data.json");
fs.writeFileSync(out, JSON.stringify(result, null, 2));
console.log("written:", out, Math.round(fs.statSync(out).size / 1024) + "KB");
for (const k of Object.keys(result)) {
  const v = result[k] as unknown;
  const n = Array.isArray(v) ? v.length : typeof v === "object" && v && "products" in v ? (v as { products: unknown[] }).products.length : "-";
  console.log(`  ${k}: ${n}`);
}
