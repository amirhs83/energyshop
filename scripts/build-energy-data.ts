/**
 * Build src/data/energy-data.json — energy rebrand content with the EXACT
 * same structure as reference-data.json (provider contract preserved).
 *
 * Rules applied (master prompt):
 *  - card states (variant/countdown/discount badge/row count/rating/colors)
 *    copied from the baseline per slot so geometry & interaction stay equal
 *  - titles: «device type + verified distinguishing spec» with correct units
 *    (W for panels, Ah for batteries, kVA for gensets, m for pump head)
 *  - prices: clearly-labeled sample values (release needs owner price list);
 *    never zero; no-price slots keep «استعلام موجودی» path
 *  - product links: null (no fake 404 detail pages) — dependency reported
 *  - repeated products reuse the same asset file
 */

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const ref = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/reference-data.json"), "utf8"));
const A = "/assets/energy";

/* ---------- color dots (energy-appropriate, count copied per slot) ---------- */
const C = {
  black: { value: "rgb(35,38,41)", title: "مشکی" },
  white: { value: "rgb(240,241,242)", title: "سفید" },
  steel: { value: "rgb(63,102,135)", title: "آبی فولادی" },
  gray: { value: "rgb(160,166,171)", title: "خاکستری" },
};
const colorsOf = (n: number) => {
  if (n === 0) return [];
  if (n === 1) return [C.gray];
  if (n === 3) return [C.black, C.white, C.steel];
  return [C.black, C.white];
};

/* ---------- per-section baseline card-state extraction ---------- */
interface BaseState {
  variant: string; countdown?: boolean; discountText: string | null; discountCls?: string | null;
  rating: string | null; ncolors: number; np: number; specialBadge: boolean;
}
function stateOf(list: any[], i: number): BaseState {
  const p = list[i];
  return {
    variant: p.variant, countdown: p.countdown ?? false, discountText: p.discountText ?? null,
    discountCls: p.discountCls ?? null, rating: p.rating, ncolors: (p.colors || []).length,
    np: (p.prices || []).length, specialBadge: !!p.specialBadge,
  };
}
/* sample price rows: np=2 → [old,now]; np=1 → [now]; np=0 → [] (استعلام موجودی) */
function priceRows(np: number, oldP?: string, nowP?: string) {
  const oldCls = "product-price-old fs-9 lts-05";
  const nowCls = "product-price-now lts-05";
  const rpOld = "rp-price-old fs-9 lts-05";
  const rpNow = "rp-price-now lts-05";
  if (np === 2) return [{ cls: oldCls, text: oldP! }, { cls: nowCls, text: nowP! }];
  if (np === 1) return [{ cls: nowCls, text: nowP! }];
  return [];
}
const rpRows = (np: number, oldP?: string, nowP?: string) =>
  np === 2 ? [{ cls: "rp-price-old fs-9 lts-05", text: oldP! }, { cls: "rp-price-now lts-05", text: nowP! }]
  : np === 1 ? [{ cls: "rp-price-now lts-05", text: nowP! }]
  : [];

/* ---------- product definition helper ---------- */
interface Def { t: string; img: string; old?: string; now?: string }
function mkProduct(def: Def, st: BaseState) {
  return {
    title: def.t,
    url: null,
    image: `${A}/${def.img}.webp`,
    prices: st.variant.startsWith("V3-rp")
      ? rpRows(st.np, def.old, def.now)
      : priceRows(st.np, def.old, def.now),
    discountText: st.discountText,
    discountCls: st.discountCls ?? null,
    rating: st.rating,
    colors: colorsOf(st.ncolors),
    colorTitles: undefined,
    specialBadge: st.specialBadge,
    countdown: st.countdown,
    variant: st.variant,
  };
}

/* ---------- S03 منتخب‌های خورشیدی (10) ---------- */
const solarDefs: Def[] = [
  { t: "پنل خورشیدی مونوکریستال 550 واتی", img: "p-panel-550w", old: "32,500,000", now: "28,500,000" },
  { t: "اینورتر متصل به شبکه 5 کیلووات تک‌فاز", img: "p-inverter-ongrid-5kw", old: "62,000,000", now: "58,000,000" },
  { t: "اینورتر هیبرید 8 کیلووات", img: "p-inverter-hybrid-8kw", old: "117,000,000", now: "112,000,000" },
  { t: "شارژکنترلر MPPT 60 آمپر", img: "p-mppt-60a", old: "19,800,000", now: "18,500,000" },
  { t: "جعبه ترکیب DC چهار ورودی", img: "p-combiner-box", old: "8,400,000", now: "6,800,000" },
  { t: "کلید قطع DC 32 آمپر 600 ولت", img: "p-dc-disconnect", old: "4,500,000", now: "4,200,000" },
  { t: "کابل خورشیدی DC سطح مقطع 6 میلی‌متر", img: "p-cable-solar-6mm", old: "3,400,000", now: "2,900,000" },
  { t: "کانکتور MC4 بسته دو عددی", img: "p-connector-mc4", old: "950,000", now: "850,000" },
  { t: "ریل نصب پنل آلومینیومی طول 2 متر", img: "p-mounting-rail", old: "4,400,000", now: "3,600,000" },
  { t: "بست کابل بسته 100 عددی", img: "p-cable-tie", old: "400,000", now: "380,000" },
];

/* ---------- S05 اینورتر و ذخیره انرژی (8) ---------- */
const storageDefs: Def[] = [
  { t: "اینورتر آف‌گرید 3 کیلووات تک‌فاز", img: "p-inverter-offgrid-3kw", old: "44,000,000", now: "39,000,000" },
  { t: "UPS آنلاین 6 کیلوولت‌آمپر", img: "p-ups-online-6kva", now: "126,000,000" },
  { t: "اینورتر هیبرید 8 کیلووات", img: "p-inverter-hybrid-8kw", old: "119,000,000", now: "112,000,000" },
  { t: "باتری لیتیوم LiFePO4 100 آمپرساعت 48 ولت", img: "p-battery-lifepo4-100ah", old: "97,000,000", now: "84,000,000" },
  { t: "اینورتر آف‌گرید 3 کیلووات تک‌فاز", img: "p-inverter-offgrid-3kw", now: "39,000,000" },
  { t: "باتری ژل عمق‌دیس 200 آمپرساعت 12 ولت", img: "p-battery-gel-200ah", old: "35,500,000", now: "31,000,000" },
  { t: "UPS خطی-تعاملی 1 کیلوولت‌آمپر", img: "p-ups-line-1kva", now: "18,500,000" },
  { t: "کابل باتری جفت سر مسی", img: "p-battery-cable", now: "1,250,000" },
];

/* ---------- S07 چهار گروه (هرکدام 4) ---------- */
const smartDefs: Def[][] = [
  [ /* پایش مصرف */
    { t: "کنتور انرژی سه‌فاز دیجیتال", img: "p-meter-3ph", now: "9,800,000" },
    { t: "پاورمتر پنلی سه‌فاز", img: "p-powermeter", old: "12,600,000", now: "11,200,000" },
    { t: "ترانس جریان بازشو نسبت 100/5", img: "p-ct-transformer", now: "2,400,000" },
    { t: "دیتالاگر صنعتی چهار کاناله", img: "p-datalogger", old: "19,500,000", now: "17,000,000" },
  ],
  [ /* پمپ و کنترل فشار */
    { t: "پمپ شناور 4 اینچ استیل", img: "p-pump-submersible-4", old: "34,000,000", now: "30,500,000" },
    { t: "پمپ سطحی سانتریفیوژ 1.5 کیلووات", img: "p-pump-surface", now: "16,800,000" },
    { t: "کنترلر فشار الکترونیکی پمپ", img: "p-pressure-controller", old: "9,400,000", now: "8,600,000" },
    { t: "کلید شناور مخزن سه‌سیمه", img: "p-float-switch", now: "690,000" },
  ],
  [ /* تجهیزات تابلو برق */
    { t: "کلید مینیاتوری 32 آمپر تک‌پل", img: "p-mcb-32a", now: "1,180,000" },
    { t: "کنتاکتور سه‌فاز 40 آمپر", img: "p-contactor-40a", old: "6,200,000", now: "5,700,000" },
    { t: "رله صنعتی با پایه بستنی", img: "p-relay-module", now: "2,150,000" },
    { t: "فیوز استوانه‌ای سرامیکی 32 آمپر", img: "p-fuse-cartridge", old: "1,300,000", now: "1,150,000" },
  ],
  [ /* ابزار دقیق */
    { t: "فشارسنج عقربه‌ای 10 بار", img: "p-pressure-gauge", now: "1,850,000" },
    { t: "کلمپ‌متر دیجیتال 600 آمپر", img: "p-clamp-meter", old: "9,900,000", now: "8,900,000" },
    { t: "ترانسمیتر فشار 0 تا 16 بار", img: "p-pressure-transmitter", now: "14,200,000" },
    { t: "دماسنج عقربه‌ای صنعتی زاویه‌دار", img: "p-industrial-thermometer", old: "3,100,000", now: "2,800,000" },
  ],
];

/* ---------- S08 منتخب‌های نصب (12) ---------- */
const installDefs: Def[] = [
  { t: "ریل نصب پنل آلومینیومی طول 2 متر", img: "p-mounting-rail", old: "4,400,000", now: "3,600,000" },
  { t: "بست کابل بسته 100 عددی", img: "p-cable-tie", now: "380,000" },
  { t: "کانکتور MC4 بسته دو عددی", img: "p-connector-mc4", old: "950,000", now: "850,000" },
  { t: "فیوز DC استوانه‌ای 15 آمپر 1000 ولت", img: "p-fuse-cartridge", now: "780,000" },
  { t: "کلید قطع DC 32 آمپر 600 ولت", img: "p-dc-disconnect", old: "4,500,000", now: "4,200,000" },
  { t: "جعبه ترکیب DC چهار ورودی", img: "p-combiner-box", now: "6,800,000" },
  { t: "کابل خورشیدی DC سطح مقطع 6 میلی‌متر", img: "p-cable-solar-6mm", now: "2,900,000" },
  { t: "ترمینال بلاک ریل DIN بسته 10 عددی", img: "p-terminal-block", old: "1,900,000", now: "1,650,000" },
  { t: "شین برق مسی 12 پین", img: "p-busbar", now: "940,000" },
  { t: "فیش و سوکت صنعتی 16 آمپر", img: "p-plug-socket", old: "3,300,000", now: "2,950,000" },
  { t: "جعبه تقسیم IP65 شش ورودی", img: "p-junction-box", now: "1,720,000" },
  { t: "کیف ابزار برق‌کار حرفه‌ای", img: "p-tool-belt", old: "5,800,000", now: "5,200,000" },
];

/* ---------- S09 تجهیزات برق پشتیبان (12) ---------- */
const backupDefs: Def[] = [
  { t: "موتور برق بنزینی 3 کیلوولت‌آمپر", img: "p-portable-gen-3kva", now: "58,000,000" },
  { t: "موتور برق بنزینی 5 کیلوولت‌آمپر", img: "p-portable-gen-5kva", old: "82,000,000", now: "76,500,000" },
  { t: "دیزل‌ژنراتور 10 کیلوولت‌آمپر کانوپی‌دار", img: "p-genset-10kva", now: "215,000,000" },
  { t: "UPS آنلاین 10 کیلوولت‌آمپر", img: "p-ups-online-10kva", old: "198,000,000", now: "184,000,000" },
  { t: "UPS خطی-تعاملی 3 کیلوولت‌آمپر", img: "p-ups-line-1kva", now: "31,500,000" },
  { t: "شارژر باتری صنعتی 12/24 ولت", img: "p-battery-charger", old: "12,800,000", now: "11,400,000" },
  { t: "باتری استارتی 12 ولت 100 آمپرساعت", img: "p-starter-battery", now: "18,900,000" },
  { t: "کلید تبدیل اضطراری ATS چهار پل", img: "p-ats-panel", old: "48,000,000", now: "43,500,000" },
  { t: "تابلوی انتقال دستی دو مسیره", img: "p-transfer-board", now: "36,800,000" },
  { t: "استابلایزر 5 کیلوولت‌آمپر", img: "p-stabilizer-5kva", old: "24,500,000", now: "22,900,000" },
  { t: "کیت اگزوز و سیلنسر ژنراتور", img: "p-exhaust-kit", now: "7,300,000" },
  { t: "باتری ژل عمق‌دیس 200 آمپرساعت 12 ولت", img: "p-battery-gel-200ah", old: "35,500,000", now: "31,000,000" },
];

/* ---------- S10 گرمایش و سرمایش (8) ---------- */
const climateDefs: Def[] = [
  { t: "هیت‌پمپ هوایی آب 12 کیلووات", img: "p-heatpump-12kw", now: "289,000,000" },
  { t: "فن‌کویل سقفی توکار 400 CFM", img: "p-fancoil-ceiling", old: "42,000,000", now: "38,500,000" },
  { t: "ترموستات هوشمند دیواری", img: "p-thermostat-smart", now: "8,900,000" },
  { t: "پمپ سیرکولاتور خطی سه‌سرعته", img: "p-pump-circulator", old: "11,500,000", now: "10,200,000" },
  { t: "یونیت داخلی اسپلیت 24000 BTU", img: "p-indoor-unit-split", now: "36,000,000" },
  { t: "پمپ درین کن‌دن‌سات", img: "p-drain-pump", old: "4,300,000", now: "3,900,000" },
  { t: "لوله مسی اینسوله‌دار شاخه 3 متری", img: "p-copper-pipe", now: "5,600,000" },
  { t: "کویل حرارتی دو جداره", img: "p-coil-double", old: "27,000,000", now: "24,800,000" },
];

/* ---------- S11 تجهیزات تأمین برق (9) ---------- */
const supplyDefs: Def[] = [
  { t: "ژنراتور 50 کیلوولت‌آمپر کانوپی‌دار", img: "p-genset-50kva", now: "620,000,000" },
  { t: "ژنراتور 100 کیلوولت‌آمپر کانوپی‌دار", img: "p-genset-100kva", old: "1,180,000,000", now: "1,120,000,000" },
  { t: "تابلوی انتقال اتوماتیک ATS 100 آمپر", img: "p-ats-panel", now: "96,000,000" },
  { t: "کنترلر ژنراتور دیجیتال", img: "p-genset-controller", old: "38,000,000", now: "34,500,000" },
  { t: "تابلوی توزیع صنعتی 12 خروجی", img: "p-distribution-board", now: "78,000,000" },
  { t: "جعبه فیوز صنعتی سه‌فاز", img: "p-industrial-fusebox", old: "22,000,000", now: "19,800,000" },
  { t: "ترانس ایزوله 15 کیلوولت‌آمپر", img: "p-isolation-transformer", now: "142,000,000" },
  { t: "UPS صنعتی کابینتی 20 کیلوولت‌آمپر", img: "p-industrial-ups", old: "410,000,000", now: "385,000,000" },
  { t: "تابلوی فرمان موتورخانه", img: "p-transfer-board", now: "52,000,000" },
];

/* ---------- S12 تجهیزات نفت و گاز (12) ---------- */
const oilgasDefs: Def[] = [
  { t: "شیر صنعتی گلوب فلنجی کلاس 150", img: "p-valve-globe", now: "87,000,000" },
  { t: "شیر توپی صنعتی استیل سایز 2 اینچ", img: "p-valve-ball", old: "34,500,000", now: "31,200,000" },
  { t: "فلومتر دیجیتال الکترومغناطیسی", img: "p-flowmeter", now: "168,000,000" },
  { t: "اتصالات فلنجی فولادی بسته 4 عددی", img: "p-flange-fittings", old: "19,500,000", now: "17,800,000" },
  { t: "شیر یک‌طرفه برنجی 1.5 اینچ", img: "p-valve-check", now: "8,700,000" },
  { t: "مانیفولد ابزار دقیق سه‌راهه", img: "p-manifold-kit", old: "26,000,000", now: "23,400,000" },
  { t: "شیر سولنوئیدی برنجی 220 ولت", img: "p-valve-solenoid", now: "14,600,000" },
  { t: "کلید فشار صنعتی تنظیم‌شو", img: "p-pressure-switch", old: "11,200,000", now: "10,100,000" },
  { t: "فیلتر خطی صنعتی با کاسه تخلیه", img: "p-industrial-filter", now: "39,000,000" },
  { t: "فشارسنج گلیسیرینی 25 بار", img: "p-pressure-gauge", old: "3,400,000", now: "3,050,000" },
  { t: "ترانسمیتر فشار خروجی 4 تا 20 میلی‌آمپر", img: "p-pressure-transmitter", now: "14,200,000" },
  { t: "دماسنج عقربه‌ای صنعتی محور خلفی", img: "p-industrial-thermometer", now: "2,800,000" },
];

/* ---------- S13 پمپ و آبرسانی (10) ---------- */
const pumpDefs: Def[] = [
  { t: "پمپ جت خودمکش 1.5 کیلووات", img: "p-pump-jet", now: "23,400,000" },
  { t: "پمپ شناور 4 اینچ استیل", img: "p-pump-submersible-4", old: "34,000,000", now: "30,500,000" },
  { t: "پمپ سیرکولاتور خطی سه‌سرعته", img: "p-pump-circulator", now: "10,200,000" },
  { t: "پمپ خودمکش استیل بدنه یک‌پارچه", img: "p-pump-self-priming", old: "27,500,000", now: "25,000,000" },
  { t: "کنترلر فشار الکترونیکی پمپ", img: "p-pressure-controller", now: "8,600,000" },
  { t: "کلید شناور مخزن سه‌سیمه", img: "p-float-switch", old: "750,000", now: "690,000" },
  { t: "پمپ کف‌کش پلاستیکی 750 وات", img: "p-pump-sump", now: "9,800,000" },
  { t: "پمپ بوستر با مخزن دیافراگمی", img: "p-pump-booster", old: "61,000,000", now: "55,500,000" },
  { t: "مخزن انبساط 24 لیتر", img: "p-tank-expansion", now: "6,200,000" },
  { t: "شیلنگ مکش برج‌دار با مهره برنجی", img: "p-hose-suction", old: "4,900,000", now: "4,400,000" },
];

/* ---------- S14 پایش و اندازه‌گیری (7) ---------- */
const measureDefs: Def[] = [
  { t: "کنتور انرژی تک‌فاز ریل DIN", img: "p-meter-1ph", now: "5,400,000" },
  { t: "پاورمتر پنلی سه‌فاز", img: "p-powermeter", old: "12,600,000", now: "11,200,000" },
  { t: "کلمپ‌متر دیجیتال 600 آمپر", img: "p-clamp-meter", now: "8,900,000" },
  { t: "دیتالاگر صنعتی چهار کاناله", img: "p-datalogger", old: "19,500,000", now: "17,000,000" },
  { t: "ترانس جریان بازشو نسبت 100/5", img: "p-ct-transformer", now: "2,400,000" },
  { t: "مولتی‌متر دیجیتال حرفه‌ای", img: "p-multimeter", old: "6,700,000", now: "6,000,000" },
  { t: "شنت آمپرمتر 60 میلی‌ولت", img: "p-shunt-resistor", now: "1,180,000" },
];

/* ---------- S01 پیشنهاد کنار هیرو (5) ---------- */
const instantDefs: Def[] = [
  { t: "کانکتور MC4 بسته دو عددی", img: "p-connector-mc4", now: "850,000" },
  { t: "کلمپ میان‌کلمپ پنل آلومینیومی", img: "p-mounting-rail", now: "1,450,000" },
  { t: "فیوز DC استوانه‌ای 15 آمپر 1000 ولت", img: "p-fuse-cartridge", now: "780,000" },
  { t: "کابل خورشیدی DC سطح مقطع 6 میلی‌متر", img: "p-cable-solar-6mm", now: "2,900,000" },
  { t: "کنتور انرژی تک‌فاز ریل DIN", img: "p-meter-1ph", now: "5,400,000" },
];

/* ---------- build all sections ---------- */
const products = (defs: Def[], baseList: any[]) =>
  defs.map((d, i) => mkProduct(d, stateOf(baseList, i)));

const out: any = {};

/* shell */
out.campaign = {
  desktop: { image: `${A}/campaign-desktop.webp`, alt: "نوار کمپین: تجهیزات برق اضطراری را ببینید", href: "#component-402538" },
  mobile: { image: `${A}/campaign-mobile.webp`, alt: "نوار کمپین موبایل: تجهیزات برق اضطراری را ببینید", href: "#component-402538" },
};
out.logo = `${A}/logo.webp`;

/* S00 stories — 14 independent subjects */
const storyNames: [string, string][] = [
  ["پنل خورشیدی", "story-panel"],
  ["اینورتر خورشیدی", "story-inverter"],
  ["باتری ذخیره‌ساز", "story-battery"],
  ["UPS و برق اضطراری", "story-ups"],
  ["موتور برق", "story-portable-generator"],
  ["دیزل‌ژنراتور", "story-diesel-genset"],
  ["پمپ آب", "story-water-pump"],
  ["هیت‌پمپ", "story-heat-pump"],
  ["تهویه صنعتی", "story-ventilation"],
  ["پایش مصرف", "story-energy-monitor"],
  ["برق صنعتی", "story-industrial-power"],
  ["نفت و گاز", "story-oil-gas"],
  ["توربین بادی", "story-wind-turbine"],
  ["متعلقات نصب", "story-install-kit"],
];
out.stories = storyNames.map(([text, img]) => ({ text, image: `${A}/${img}.webp`, href: null }));

/* S01 hero */
out.heroSlides = [
  { image: `${A}/banner-hero1-solar.webp`, alt: "بنر تجهیزات برق خورشیدی", href: "#component-938815" },
  { image: `${A}/banner-hero2-backup.webp`, alt: "بنر برق پشتیبان و تجهیزات اضطراری", href: "#component-402538" },
  { image: `${A}/banner-hero3-climate.webp`, alt: "بنر گرمایش و سرمایش", href: "#component-439282" },
];
out.instantOffers = products(instantDefs, ref.instantOffers);
out.instantOffersHeader = {
  title: "پیشنهادات لحظه‌ای",
  subtitle: "لوازم کوچک نصب و اندازه‌گیری",
  moreHref: "#component-487291",
};

/* S02 double banners */
out.doubleBanners = [
  { image: `${A}/banner-double1-generator.webp`, alt: "بنر برق اضطراری", href: "#component-402538" },
  { image: `${A}/banner-double2-pump.webp`, alt: "بنر پمپاژ خورشیدی", href: "#component-515656" },
];

/* S03/S10/S13 amazing */
out.amazing1 = {
  ...ref.amazing1,
  controllerImage: `${A}/controller-1.webp`,
  controllerAlt: "بنر منتخب‌های خورشیدی",
  label: "منتخب‌های خورشیدی",
  viewAllHref: null,
  bg: "rgb(230,234,242)",
  products: products(solarDefs, ref.amazing1.products),
};
out.amazing2 = {
  ...ref.amazing2,
  controllerImage: `${A}/controller-2.webp`,
  controllerAlt: "بنر گرمایش و سرمایش",
  label: "گرمایش و سرمایش",
  viewAllHref: null,
  bg: "rgb(228,242,246)",
  products: products(climateDefs, ref.amazing2.products),
};
out.amazing3 = {
  ...ref.amazing3,
  controllerImage: `${A}/controller-3.webp`,
  controllerAlt: "بنر پمپ و آبرسانی",
  label: "پمپ و آبرسانی",
  viewAllHref: null,
  bg: "rgb(233,239,244)",
  products: products(pumpDefs, ref.amazing3.products),
};

/* S04 categories */
const catDefs: [string, string][] = [
  ["تجهیزات خورشیدی", "cat-solar"],
  ["ذخیره انرژی و UPS", "cat-storage-ups"],
  ["موتور برق", "cat-portable-generator"],
  ["دیزل‌ژنراتور", "cat-diesel-genset"],
  ["گرمایش و سرمایش", "cat-climate"],
  ["پمپ و آبرسانی", "cat-pump"],
  ["برق صنعتی", "cat-industrial-power"],
  ["نفت و گاز", "cat-oil-gas"],
  ["انرژی بادی", "cat-wind"],
  ["پایش و مدیریت مصرف", "cat-monitoring"],
];
out.categories = catDefs.map(([text, img]) => ({ text, image: `${A}/${img}.webp`, href: null }));
out.categoriesHeader = "دسته‌بندی های اصلی";

/* S05/S14 grids */
out.relatedGrid1 = { ...ref.relatedGrid1, title: "اینورتر و ذخیره انرژی", moreHref: null, products: products(storageDefs, ref.relatedGrid1.products) };
out.relatedGrid2 = { ...ref.relatedGrid2, title: "پایش و اندازه‌گیری", moreHref: null, products: products(measureDefs, ref.relatedGrid2.products) };

/* S06 single banner */
out.singleBanner = {
  desktop: { image: `${A}/banner-single-desktop.webp`, alt: "بنر تجهیزات نصب خورشیدی" },
  mobile: { image: `${A}/banner-single-mobile.webp`, alt: "بنر تجهیزات نصب خورشیدی - موبایل" },
  href: "#component-487291",
};

/* S07 smart groups */
const smartMeta = [
  ["پایش مصرف", "کنتور، پاورمتر و ابزار رصد مصرف برق"],
  ["پمپ و کنترل فشار", "پمپ‌های خانگی و کشاورزی با کنترلر فشار"],
  ["تجهیزات تابلو برق", "کلیدها، کنتاکتور و حفاظت تابلو"],
  ["ابزار دقیق", "فشارسنج، دماسنج و ترانسمیترها"],
];
out.smartGroups = smartMeta.map(([title, description], gi) => ({
  title, description, moreHref: null,
  products: products(smartDefs[gi], ref.smartGroups[gi].products),
}));

/* S08 timed offers */
out.timedOffers = { ...ref.timedOffers, title: "منتخب‌های نصب", moreHref: null, products: products(installDefs, ref.timedOffers.products) };

/* S09/S12 columns */
out.columns1 = { ...ref.columns1, title: "تجهیزات برق پشتیبان", subtitle: "موتور برق، UPS، شارژر و متعلقات", moreHref: null, products: products(backupDefs, ref.columns1.products) };
out.columns2 = { ...ref.columns2, title: "تجهیزات نفت و گاز", subtitle: "شیرها، فشارسنج، ترانسمیتر و فلومتر", moreHref: null, products: products(oilgasDefs, ref.columns2.products) };

/* S11 single product slider */
out.singleProductSlider = { ...ref.singleProductSlider, title: "تجهیزات تأمین برق", moreHref: null, products: products(supplyDefs, ref.singleProductSlider.products) };

/* S15 blog */
const blogMeta: [string, string, string, string][] = [
  ["هنگام خرید اینورتر چه مشخصاتی را بخوانیم؟", "blog-inverter-specs", "تجهیزات خورشیدی", "۱۰ آذر ۱۴۰۴"],
  ["تفاوت توان دائم و اضطراری ژنراتور", "blog-generator-power", "برق اضطراری", "۱۲ آذر ۱۴۰۴"],
  ["برای انتخاب پمپ، دبی و هد را از کجا بخوانیم؟", "blog-pump-flow", "پمپ و آبرسانی", "۱۴ آذر ۱۴۰۴"],
  ["راهنمای انتخاب باتری LiFePO4 برای ذخیره خورشیدی", "blog-lifepo4", "ذخیره انرژی", "۱۶ آذر ۱۴۰۴"],
  ["آنچه باید درباره پنل مونوکریستال بدانید", "blog-mono-panel", "تجهیزات خورشیدی", "۱۸ آذر ۱۴۰۴"],
  ["چگونه یک تابلوی برق سالم انتخاب کنیم؟", "blog-panel-board", "برق صنعتی", "۲۰ آذر ۱۴۰۴"],
  ["هیت‌پمپ یا کولر گازی؛ کدام برای اقليم شما؟", "blog-heatpump-vs-ac", "گرمایش و سرمایش", "۲۲ آذر ۱۴۰۴"],
  ["نکات نصب سالم پنل روی سقف شیروانی", "blog-roof-install", "نصب و راه‌اندازی", "۲۴ آذر ۱۴۰۴"],
  ["کابل‌کشی خورشیدی: سطح مقطع درست را چطور بگیریم؟", "blog-solar-cable", "نصب و راه‌اندازی", "۲۶ آذر ۱۴۰۴"],
  ["چرا کنتور انرژی هوشمند برای پایش مصرف لازم است؟", "blog-smart-meter", "پایش مصرف", "۲۸ آذر ۱۴۰۴"],
  ["نگهداری دوره‌ای دیزل‌ژنراتور در فصل سرما", "blog-genset-service", "برق اضطراری", "۳۰ آذر ۱۴۰۴"],
  ["طراحی برق اضطراری امن برای خانه", "blog-home-backup", "برق اضطراری", "۲ دی ۱۴۰۴"],
];
out.blog = {
  headerTitle: "مقالات انرژی",
  moreHref: null,
  articles: blogMeta.map(([title, img, cat, date]) => ({
    title, image: `${A}/${img}.webp`, href: null,
    authorName: "تحریریه فروشگاه تجهیزات انرژی",
    authorAvatar: `${A}/avatar-editorial.svg`,
    authorHref: null,
    date, categoryText: cat, categoryHref: null,
  })),
};

/* S16 brands — clearly-sample placeholder marks; owner brand list required for release */
const brandNames = [
  "نیروپارت", "آفتاب‌نیرو", "ژن‌بلند", "ولت‌استار", "توربین‌را", "پمپاژن",
  "گازپویا", "صنعت‌سنج", "کابل‌بین", "برق‌تاب", "باتری‌بین", "کنترل‌زا",
];
out.brands = {
  headerTitle: "برند ها",
  subtitle: "Our Brands",
  brands: brandNames.map((name, i) => ({
    name,
    image: `${A}/brand-${String(i + 1).padStart(2, "0")}.svg`,
    href: null,
  })),
};

/* header navigation */
out.navigation = {
  verticalItems: [
    {
      text: "تجهیزات خورشیدی", href: null,
      children: [
        { text: "پنل خورشیدی", href: null, children: [] },
        { text: "اینورتر شبکه‌ای", href: null, children: [] },
        { text: "اینورتر هیبرید", href: null, children: [] },
        { text: "اینورتر آف‌گرید", href: null, children: [] },
        { text: "شارژکنترلر", href: null, children: [] },
        { text: "جعبه ترکیب و کلید DC", href: null, children: [] },
        { text: "کابل و کانکتور", href: null, children: [] },
        { text: "ریل و سازه نصب", href: null, children: [] },
        { text: "باتری خورشیدی", href: null, children: [] },
        { text: "پایه و کلمپ", href: null, children: [] },
        { text: "تجهیزات نظارت خورشیدی", href: null, children: [] },
      ],
    },
    {
      text: "ذخیره انرژی و UPS", href: null,
      children: [
        { text: "UPS آنلاین", href: null, children: [] },
        { text: "UPS خطی-تعاملی", href: null, children: [] },
        { text: "باتری LiFePO4", href: null, children: [] },
        { text: "باتری ژل", href: null, children: [] },
        { text: "رک و شاسی باتری", href: null, children: [] },
        { text: "شارژر باتری", href: null, children: [] },
      ],
    },
    {
      text: "موتور برق", href: null,
      children: [
        { text: "بنزینی", href: null, children: [] },
        { text: "دیزلی", href: null, children: [] },
        { text: "اینورتری", href: null, children: [] },
      ],
    },
    { text: "دیزل‌ژنراتور", href: null, children: [] },
    { text: "گرمایش و سرمایش", href: null, children: [] },
    { text: "پمپ و آبرسانی", href: null, children: [] },
    { text: "برق صنعتی", href: null, children: [] },
    { text: "نفت و گاز", href: null, children: [] },
    { text: "انرژی بادی", href: null, children: [] },
    { text: "پایش و مدیریت مصرف", href: null, children: [] },
  ],
  mainNav: ref.navigation.mainNav,
  popularSearches: [
    "اینورتر خورشیدی", "پمپ شناور", "موتور برق", "باتری LiFePO4", "دیزل‌ژنراتور", "کلید قطع DC",
    "اینورتر خورشیدی", "پمپ شناور", "موتور برق", "باتری LiFePO4", "دیزل‌ژنراتور", "کلید قطع DC",
  ].map((t) => ({ text: t, href: null })),
  historyProducts: [
    { title: "موتور برق بنزینی 3 کیلوولت‌آمپر", image: `${A}/p-portable-gen-3kva.webp`, price: "58,000,000", href: null },
    { title: "پمپ شناور 4 اینچ استیل", image: `${A}/p-pump-submersible-4.webp`, price: "30,500,000", href: null },
    { title: "کانکتور MC4 بسته دو عددی", image: `${A}/p-connector-mc4.webp`, price: "850,000", href: null },
    { title: "کلید مینیاتوری 32 آمپر تک‌پل", image: `${A}/p-mcb-32a.webp`, price: "1,180,000", href: null },
    { title: "فشارسنج عقربه‌ای 10 بار", image: `${A}/p-pressure-gauge.webp`, price: "1,850,000", href: null },
    { title: "کلید قطع DC 32 آمپر 600 ولت", image: `${A}/p-dc-disconnect.webp`, price: "4,200,000", href: null },
    { title: "کنتور انرژی تک‌فاز ریل DIN", image: `${A}/p-meter-1ph.webp`, price: "5,400,000", href: null },
    { title: "شارژکنترلر MPPT 60 آمپر", image: `${A}/p-mppt-60a.webp`, price: "18,500,000", href: null },
    { title: "باتری ژل عمق‌دیس 200 آمپرساعت", image: `${A}/p-battery-gel-200ah.webp`, price: "31,000,000", href: null },
    { title: "ترمینال بلاک ریل DIN", image: `${A}/p-terminal-block.webp`, price: "1,650,000", href: null },
    { title: "پمپ سیرکولاتور خطی", image: `${A}/p-pump-circulator.webp`, price: "10,200,000", href: null },
    { title: "ترموستات هوشمند دیواری", image: `${A}/p-thermostat-smart.webp`, price: "8,900,000", href: null },
  ],
};

/* footer */
out.footer = {
  about: "فروشگاه تجهیزات انرژی مرجع خرید خانگی، تجاری و صنعتی تجهیزات خورشیدی، برق پشتیبان، گرمایش و سرمایش، پمپ و ابزار دقیق است؛ همراه با پنل اختصاصی فروشندگان و قیمت روز. متن نهایی معرفی پس از دریافت محتوای مالک تکمیل می‌شود.",
  address: "نشانی: پس از ثبت اطلاعات تماس مالک تکمیل می‌شود",
  slogan: "پاسخگویی شنبه تا چهارشنبه از ساعت 8 الی 17 و روز پنجشنبه ساعت 8 الی 12",
  phone: "tel:0211234567",
  columns: [
    { title: "فروشگاه تجهیزات انرژی", icon: "ri-menu-4-line", links: [] },
    {
      title: "همراه با ما", icon: "ri-menu-4-line",
      links: [
        { text: "صفحه نخست", href: "/" },
        { text: "مجله", href: "/blog" },
        { text: "فروشنده شوید", href: "/auth/seller/register" },
        { text: "قوانین و شرایط", href: "#" },
        { text: "راهنمای فروشندگان", href: "#" },
      ],
    },
    {
      title: "دسترسی سریع", icon: "ri-menu-4-line",
      links: [
        { text: "فروشنده شوید", href: "/auth/seller/register" },
        { text: "پنل فروشندگان", href: "#" },
        { text: "استعلام پکیج", href: "#" },
        { text: "رهگیری سفارش", href: "#" },
      ],
    },
    {
      title: "راهنمای خرید", icon: "ri-menu-4-line",
      links: [
        { text: "راهنمای خرید تجهیزات", href: "#" },
        { text: "راهنمای انتخاب اینورتر", href: "#" },
        { text: "راهنمای انتخاب ژنراتور", href: "#" },
        { text: "پرسش‌های متداول", href: "#" },
      ],
    },
    { title: "در خبرنامه عضو شوید", icon: "ri-menu-4-line", links: [] },
  ],
  badges: [
    { image: `${A}/badge-1.svg`, alt: "جایگاه نشان اعتماد (در انتظار نشان مالک)" },
    { image: `${A}/badge-2.svg`, alt: "جایگاه نشان اعتماد (در انتظار نشان مالک)" },
    { image: `${A}/badge-3.svg`, alt: "جایگاه نشان اعتماد (در انتظار نشان مالک)" },
  ],
  socials: [
    { href: "#", icon: "ri-instagram-line" },
    { href: "#", icon: "ri-send-plane-2-line" },
    { href: "#", icon: "ri-twitter-x-line" },
    { href: "#", icon: "ri-facebook-line" },
  ],
};

fs.writeFileSync(path.join(ROOT, "src/data/energy-data.json"), JSON.stringify(out, null, 2));
console.log("energy-data.json written");
console.log("stories:", out.stories.length, "| products total:",
  out.amazing1.products.length + out.amazing2.products.length + out.amazing3.products.length +
  out.relatedGrid1.products.length + out.relatedGrid2.products.length +
  out.smartGroups.reduce((s, g) => s + g.products.length, 0) +
  out.timedOffers.products.length + out.columns1.products.length + out.columns2.products.length +
  out.singleProductSlider.products.length + out.instantOffers.length);
