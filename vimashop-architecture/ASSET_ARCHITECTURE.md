# ASSET_ARCHITECTURE — معماری مدیریت منابع گرافیکی

**مبنا:** `assets/asset-manifest.json` (۸۸ entry) + `assets/fonts/font-manifest.json` (۲۲ فایل) + تایید دیسک (۰ مفقود/۰ اضافی، SHA-256 match).

## ۱. نقشه انتقال به پروژه جدید

```text
public/assets/
├── images/…            ← assets/product-images/ (41 فایل: product 19 + story 14 + blog 8)
├── banners/            ← assets/banners/ (9 فایل: hero 3 + middle 6)
├── categories/         ← assets/category-images/ (10 فایل)
├── brands/             ← assets/logos/ (12 برند)
├── logos/              ← site logo file.1736631603.77232.webp + enamad 01.png 02.png
└── fonts/              ← assets/fonts/ (10 IRANYekanX woff2/woff + 5 remixicon + فقط در صورت مجوز AdobeClean)
```

- **هیچ تصویر جدیدی تولید نمی‌شود؛ هیچ crop/resize/کیفیت‌تغییری انجام نمی‌شود** (MASTER PROMPT §15).
- نگاشت URL→مسیر محلی از `asset-manifest.json` (`traceability/asset-map.json`).
- وبپ استخراج‌شده عیناً کپی می‌شود؛ `next/image` فقط در صورتی که optimization کیفیت را تغییر ندهد — تصمیم: `<img>` با explicit width/height (فایل‌ها از قبل webp و ۴–۶ برابر بزرگتر از نمایش هستند؛ quality حفظ).

## ۲. گروه‌های Asset

| گروه | تعداد | مسیر محلی | کاربرد |ابعاد نمونه (natural→rendered) |
|---|---:|---|---|---|
| banner-hero | 3 | banners/ | S01 هیرو | 2880×600 → 809×300 |
| banner-middle | 6 | banners/ | کمپین بالا + S02 (×2) + S06 دسکتاپ/موبایل + 1 unrendered | 2880×100→1920×66.7؛ 1024×340→600.8×199.5؛ 2500×172→1233.6×84.9 |
| category | 10 | categories/ | S04 | 340×340…2000×2000 → 84.2×84.2 (دایره) |
| brand | 12 | brands/ | S16 | rendered 0×70 (h70) |
| logo | 9 | logos/ | site logo + enamad 01/02 + 6 misc | 330×100→125.4×38؛ enamad 150×150→70×70 |
| product | 19 | images/ | کارت‌ها | 600×600/800×800 → 130/65/60/70 |
| story | 14 | images/ | S00 + مودال | → 102.2 دایره / 60×60 |
| blog | 8 | images/ | S15 | article-image--center-crop |
| trust-badge | 1 | logos/ | فوتر (اشتراک با enamad) | 70×70 |

- ۱۷ entry rendered 0×0 (lazy/off-canvas هنگام کپچر) — ابعاد natural معتبرند.
- responsive variants واقعی: بنر کمپین دسکتاپ/موبایل + بنر S06 دسکتاپ/موبایل (دو فایل جدا، کلاس d-sm).

## ۳. فونت‌ها

| خانواده | وزن‌ها | فرمت | وضعیت |
|---|---|---|---|
| IRANYekanX | 300 Light / 400 Regular / 500 Medium / 700 Bold / 900 ExtraBold | woff2 + woff (۱۰ فایل) | **استفاده می‌شود** — @font-face مطابق `font-faces.json`؛ font-display: swap (مستند مرحله ۱ برای بازسازی) |
| RemixIcon | — | woff2 (اصلی) + woff/ttf/eot/svg | **استفاده می‌شود** (ri-*)؛ فقط woff2+woff بارگذاری |
| AdobeClean | 6 وزن OTF | otf | **بارگذاری نمی‌شود** (صفر استفاده رندرشده؛ ~1.5MB) — در صورت تصمیم کارفرما برای اعداد لاتین، فعال می‌شود |
| swiper-icons | — | data-URI | نیازی نیست (آیکون‌های swiper فعال نیستند) |
| Inter var | 100–900 | woff2 var | حذف (استفاده نشده) |

- فایل‌های فونت از `assets/fonts/` → `public/fonts/` با همان hash names؛ CSS در `styles/global/fonts.css`.
- حجم فونت‌های فعال: IRANYekanX woff2 ×5 ≈ 141KB + remixicon woff2 163KB — preload برای Regular/Bold + RemixIcon.

## ۴. Loading Strategy

| نوع | استراتژی |
|---|---|
| بنر کمپین + هیرو + لوگو | eager (فولد اول — مطابق مرجع: first-fold eager) |
| تصاویر کارت‌ها | `loading="lazy"` (مرجع: 205 از 221 lazy) |
| فونت | preload woff2 اصلی؛ `font-display: swap` |
| تصاویر 0×0 unrendered | lazy عادی؛ natural dims برای layout stability |

## ۵. ثبات Layout

- همه تصاویر با width/height صریح (natural or rendered ratio) → CLS هدف < 0.1 (مرجع CLS 0.2749 به دلیل challenge-reload — بازرسی مجدد در فاز اجرا).

## ۶. مجوزها و ریسک

- **IRANYekanX:** فونت تجاری — مجوز بازاستفاده نیازمند تأیید کارفرما (RISK-06؛ از `assets/fonts/` فقط برای این پروژه با مجوز).
- **تصاویر/لوگوی برندها:** متعلق به مرجع؛ استفاده در بازسازی منوط به تأیید کارفرما (RISK-07؛ reuse status در `asset-manifest.json` ثبت شد).
- وابستگی هارد به دامنه مرجع ممنوع: همه srcها به مسیرهای محلی remap می‌شوند (`asset-map.json`).

## ۷. فهرست‌های کامل

- `traceability/asset-map.json` — ۸۸ entry با مسیر محلی + SHA-256 + گروه + component usage.
- خروجی کپی: اسکریپت Stage A در IMPLEMENTATION_BLUEPRINT.
