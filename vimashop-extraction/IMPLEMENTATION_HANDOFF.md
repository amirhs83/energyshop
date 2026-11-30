# IMPLEMENTATION HANDOFF — سند انتقال به مرحله بازسازی

**هدف:** مهندس/ایجنت مرحله بعد باید با مطالعه این سند + فایل‌های ارجاع‌شده، بدون حدس‌زدن بتواند صفحه اصلی را بازسازی کند.
**اصل:** No Guesswork. No Redesign. Evidence-Based Only.

---

## ۱. معماری کلی صفحه

```text
body#light (bg: rgb(242,245,252), font: IranYekanX, direction: rtl از طریق CSS)
└── #app (Vue 3)
    └── .page-wrapper
        ├── .header-two                      ← C01+C02/C03 (غیر-sticky، position: static)
        ├── .page-content                    ← ۱۷ سکشن محتوایی (ترتیب در جدول پایین)
        ├── footer.ft-footer                 ← C18
        └── .support-floating-button         ← C20 (fixed، 58×58، z-9999)
[موبایل] + .bottom-navigation-bar             ← C19 (fixed bottom، z-1000)
```

- **کانتینر:** `.container` با max-width **1450px** + padding داخلی ۱۲px؛ در Viewportهای کمتر fluid است.
- **شبکه:** Bootstrap 5 RTL (row/col-*) + اسلایدرهای Swiper؛ grid-template-columns واقعی مشاهده‌شده در `design-system/grid.json`
- **RTL:** `<html lang="fa" dir="ltr">` است اما همه کامپوننت‌ها `direction: rtl` را از CSS می‌گیرند (`behavior/rtl-analysis.json`). در بازسازی، بهترین نتیجه با `dir="rtl"` روی html + Tailwind logical properties است؛ رفتار بصری باید با `behavior/rtl-analysis.json` سنجیده شود.

### ترتیب دقیق سکشن‌ها (۱۹۲۰×۱۰۸۰)

| ترتیب | کامپوننت | ارتفاع | مرجع |
|---|---|---|---|
| ۱ | نوار کمپین نارنجی + دکمه مشاهده | ۶۶٫۷ | `screenshots/components/desktop-top-banner.png` |
| ۲ | هدر: لوگو(۱۲۵×۳۸) + جستجو(۶۰۵×۵۰) + آیکون‌ها + منو | ۱۲۱ | `components/header/desktop-header-analysis.json` |
| ۳ | استوری‌ها (۱۰۲px دایره، ۱۲ در نما، autoplay 3000) | ۱۲۵٫۵ | `behavior/sliders.json#2` |
| ۴ | هیرو-اسلایدر آبی (۸۰۹px) + باکس «پیشنهادات لحظه ای» | ۳۰۱٫۷ | `screenshots/first-fold/desktop-1920x1080-first-fold.png` |
| ۵ | دو بنر میانی (Dena+/Tara+) | ۲۳۲٫۸ | `components/banners/banners-analysis.json` |
| ۶ | شگفت‌انگیز (۱) — کارت‌های ۱۶۵×۳۵۸ + تایمر | ۳۵۸ | `components/product-cards/desktop-card-analysis.json` |
| ۷ | دسته‌بندی‌های «لوازم مصرفی خودرو» (۴ آیتم + متن) | ۲۰۱٫۱ | `components/categories/categories-analysis.json` |
| ۸ | گرید محصولات ساده (۱۹۱٫۸×۲۹۲) | ۳۸۶٫۵ | همان |
| ۹ | بنر میانی تک | ۹۸٫۷ | `components/banners/` |
| ۱۰ | محصولات هوشمند (۳۹۶٫۷px، ۳ در نما) | ۵۴۹٫۷ | `behavior/sliders.json#9` |
| ۱۱ | پیشنهادات لحظه‌ای تایمردار (۱۹۱٫۸px، ۶ در نما) | ۲۸۷٫۱ | `behavior/sliders.json#8` |
| ۱۲ | ستون‌های محصول (۳۰۵×۱۳۲ افقی) ×۲ گرید | ۴۶۴ | `components/product-cards/` |
| ۱۳ | شگفت‌انگیز (۲) | ۳۵۸ | — |
| ۱۴ | اسلایدر تک‌محصولی | ۴۵۱ | `behavior/sliders.json#11` |
| ۱۵ | ستون‌های محصول (۲) | ۴۶۴ | — |
| ۱۶ | شگفت‌انگیز (۳) | ۳۵۸ | — |
| ۱۷ | گرید محصولات ساده (۲) | ۳۸۶٫۵ | — |
| ۱۸ | مقالات تصادفی (۲۹۳٫۸px، ۴ در نما) | ۲۸۳٫۵ | `behavior/sliders.json#15` |
| ۱۹ | برندها (۱۵۸px، ۷ در نما) | ۲۲۲ | `behavior/sliders.json#16` |
| ۲۰ | فوتر ۴ ستونه + خبرنامه + مجوزها | ۵۲۹٫۸ | `components/footer/footer-analysis.json` |

## ۲. معماری کامپوننت‌ها

فهرست کامل با ID: `components/component-index.json` (C01…C20)

### کارت محصول — نسخه ساده (`card.product`)

```text
191.8 × 292 | bg: rgb(255,255,255) | radius: 0 | shadow: none (hover → shadow)
├── تصویر: 130×130 | radius: 15px | object-fit: fill | loading: lazy | src: webp 600×600
├── عنوان: 13px/500/lh 21.6 | max-height: 46px (۲ خط) | overflow: hidden | align: start
└── قیمت: product-price-now fw-bold lts-05 | چپ‌چین | «700,000» یا «استعلام موجودی»
```

### کارت شگفت‌انگیز (`.amazing-product--card`)

```text
165.2 × 358 | bg: rgb(232,236,240) | radius: 20px | shadow-1
├── badge تخفیف نارنجی (عدد درصد)
├── تصویر ۱۸۰×۹۶٫۹ (در دسکتاپ، hidden در موبایل d-md-block d-none)
├── عنوان ۱۴px/400/lh 24
└── قیمت + تایمر شمارش معکوس
```

انواع دیگر (smart/story/column/single/sm-list): `components/product-cards/desktop-card-analysis.json` + `mobile-card-analysis.json` — انواع را با هم ادغام نکنید.

### هدر دسکتاپ

```text
.page-header (121px, position: relative, z-10)
├── --middle (75px): col-md-2 [لوگو + moon/user/cart(badge 0)] | col-md-8 [search 605×50 + دکمه «آرشیو محصولات»]
└── --bottom (46px): منوی اصلی (دسته‌بندی ها، صفحه نخست، مجله، فروشنده شوید، پرسش‌های متداول، تماس با ما) + 02144245057
```

دکمه «آرشیو محصولات» **لینک به صفحه آرشیو** است نه dropdown (`components/navigation/archive-products-button.json`, `mega-menu-open.json`).

### هدر موبایل + ناوبری پایین

- هدر responsive: ۱۱۵px + بنر ۲۸px؛ همبرگر ۴۰×۴۰ (`.navigation-container--icon`) → dropdown ۱۶۰×۲۵۷٫۵ (`behavior/mobile-navigation-panel.json`)
- bottom-nav: fixed bottom، ۷۱٫۵px، آیتم‌ها: مجله(ri-blogger-line)، دسته‌بندی(ri-apps-2-line)، خانه(ri-home-6-line، بزرگ‌تر ۷۰٫۸×۵۳٫۵)، سبد خرید(ri-shopping-basket-line)، اکانت — RTL از راست
- جستجوی موبایل: ۳۶۶×۴۲

## ۳. Design System

| توکن | مقدار واقعی | منبع |
|---|---|---|
| پس‌زمینه بدنه | `rgb(242,245,252)` | `design-system/computed-styles-key-elements.json` |
| متن اصلی | `rgb(33,37,41)` | همان |
| bg کارت ساده | `rgb(255,255,255)` | `components/product-cards/` |
| bg کارت شگفت‌انگیز | `rgb(232,236,240)` | همان |
| shadow-1 | `0 3px 5px rgba(0,0,0,?)` | `design-system/shadows.json` |
| radius کارت شگفت‌انگیز | 20px | `components/product-cards/` |
| radius تصویر کارت | 15px | همان |
| فونت | IRANYekanX (Light/Regular/Medium/Bold/ExtraBold) + AdobeClean برای اعداد | `assets/fonts/font-manifest.json` |
| مقیاس فونت | ۸،۱۰٫۴،۱۱،۱۲،۱۳،۱۴،۱۵،۱۶،۱۷،۲۰٫۸،۴۰ | `design-system/typography-usage.json` |
| کانتینر | 1450px max + 12px padding | `design-system/containers.json` |
| Breakpoint | 768px | `measurements/breakpoint-analysis.json` |
| آیکون‌ها | RemixIcon (ri-*) | `assets/fonts/` |

تمام tokenها: `design-system/*.json` (۱۵ فایل)

## ۴. Assets و داده‌ها

- **۸۸ تصویر** با URL اصلی + SHA-256: `assets/asset-manifest.json` — مسیرهای محلی برای بازاستفاده
- **۲۲ فایل فونت**: `assets/fonts/` (IRANYekanX woff2/woff، RemixIcon، AdobeClean)
- **Snapshot محتوا** (۳۰ محصول با عنوان/قیمت/تخفیف/تصویر/URL واقعی): `data/homepage-snapshot.json` — برای populate اولیه از همین داده‌ها استفاده شود
- دسته‌بندی‌ها: `data/categories.json` · بنرها: `data/banners.json` · منوها: `data/navigation.json`
- پارامترهای اسلایدرها (slidesPerView/spaceBetween/autoplay/breakpoints): `behavior/sliders.json`

## ۵. محدودیت‌های پیاده‌سازی

1. **قیمت‌ها و محصولات پویا هستند** — از Snapshot برای تست بصری استفاده شود، نه مقایسه زنده
2. تایمرها (بنر نوروزی، پیشنهادات لحظه‌ای، شگفت‌انگیز) به زمان وابسته‌اند — مقایسه بصری با Mask
3. داده محصولات از Backend می‌آید و endpoint عمومی ندارد → در بازسازی، داده از API داخلی پروژه یا فایل snapshot تأمین شود
4. فونت‌های IRANYekanX دارای مجوز تجاری هستند — وضعیت بازاستفاده باید از کارفرما تأیید شود (`LIMITATIONS.md`)
5. چالش کوکی `_dgjsc` مربوط به هاست مرجع است و نباید در نسخه بازسازی تکرار شود
6. اسکرین‌شات استوری تکی (story-item) به دلیل انیمیشن گیر نشد — از `desktop-story-item.png` صرف‌نظر یا دستی ثبت شود

## ۶. معیارهای پذیرش بصری (Visual Acceptance Criteria)

بازسازی باید در هر یک از ۱۳ Viewport مستند‌شده با مقایسه `screenshots/` تطابق داشته باشد:

- [ ] ترتیب و تعداد سکشن‌ها (۲۰ بلوک شامل هدر/فوتر) مطابق جدول بخش ۱
- [ ] کانتینر ۱۴۵۰px + padding ۱۲px در ≥۱۶۰۰
- [ ] ارتفاع هدر ۱۸۷٫۷px (دسکتاپ) و ۱۴۳px (موبایل) — بدون sticky
- [ ] کارت‌ها: ابعاد/radius/shadow مطابق بخش ۲ — ۷ نوع کارت متمایز
- [ ] تایپوگرافی: IRANYekanX، مقیاس ۱۱–۱۷px برای UI، قیمت چپ‌چین با اعداد لاتین
- [ ] Breakpoint ۷۶۸px: سوییچ هدرها و ظاهر/محو bottom-nav
- [ ] اسلایدرها: slidesPerView و autoplay مطابق `behavior/sliders.json`
- [ ] فوتر: ۵۲۹٫۸px، ۴ ستون + خبرنامه + مجوزها
- [ ] floating support: ۵۸×۵۸ fixed با z-9999
- [ ] mobile bottom-nav: ۷۱٫۵px با ۵ آیتم و آیکون‌های RemixIcon

**منابع مقایسه:** `screenshots/screenshot-manifest.json` (۴۹ اسکرین‌شات با متادیتا) + `measurements/` (۱۳ Viewport)

## ۷. فایل‌های کلیدی برای شروع کار

1. `components/component-index.json` — نقشه کامپوننت‌ها
2. `components/product-cards/desktop-card-analysis.json` + `mobile-card-analysis.json`
3. `components/header/desktop-header-analysis.json` + `mobile-header-analysis.json` + `mobile-bottom-navigation.json`
4. `behavior/sliders.json` — پیکربندی دقیق ۱۷ اسلایدر
5. `design-system/*.json` — tokenها
6. `data/homepage-snapshot.json` — محتوای واقعی
7. `assets/asset-manifest.json` — تصاویر
8. `measurements/breakpoint-analysis.json` — رفتار ریسپانسیو واقعی
