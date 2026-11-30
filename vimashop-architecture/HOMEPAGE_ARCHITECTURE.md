# HOMEPAGE_ARCHITECTURE — معماری کامل صفحه اصلی

**مرجع:** 1920×1080، DPR 1 · **ارتفاع کل:** 6725px · **ترتیب:** تأییدشده با `data/top-level-structure.json` + `measurements/desktop/desktop-1920x1080-measurements.json`

## ۱. اسکلت کلی صفحه

```text
body#light  (bg rgb(242,245,252) · font IranYekanX 16px/24 · color rgb(33,37,41) · page h=6725)
└── div.page-wrapper (flex)
    ├── header.header-two            ← H01 بنر کمپین + H02 هدر اصلی (static، h=187.7)
    ├── div.page-content             ← S00…S16 (h=5963)
    ├── footer.ft-footer             ← (container 1426×529.8، mt30/mb15)
    ├── a.support-floating-button    ← fixed 58×58، z-9999 (موبایل: 55×55)
    └── section.bottom-navigation-bar← fixed bottom 71.5px، z-1000 (فقط ≤767px)
```

## ۲. ترتیب کامل سکشن‌ها با هندسه واقعی (1920)

| ترتیب | ID | سکشن | کلاس مرجع | y | h | margin T/B | کانتینر | کامپوننت |
|---|---|---|---|---:|---:|---|---|---|
| H01 | HEADER-01 | نوار کمپین نارنجی «تخفیف نوروزی» → `/products` | `.top-banner-section` | 0 | 66.7 | 0/0 | full-width (img w-100) | C01 |
| H02 | HEADER-02 | هدر دسکتاپ | `.page-header` | 66.7 | 121 | — | 1450/12 | C02 |
| S00 | SEC-STORIES | استوری‌ها (۱۴ اسلاید، ۱۳ در نما @≥1300) | `.swiper-stories-slider-*` | 211.7 | 125.5 | 0/0 | 1450/12 | C04 |
| S01 | SEC-HERO | هیرو (۳ اسلاید fade 809px) + باکس «پیشنهادات لحظه ای» | `container` (col-lg-8 + flash box) | 353.2 | 301.7 | 0/25 | 1450/12 | C05+C06-adjacent |
| S02 | SEC-BANNER-2TH | دو بنر میانی Dena+/Tara+ → `/products?tag=دنا`، `/products` | `.banner-middle-2th` | 679.8 | 232.8 | 0/20 | 1450/12 | C07 |
| S03 | SEC-AMAZING-1 | شگفت‌انگیز ۱ «محصولات تخفیف دار» (۱۰ اسلاید) | `.amazing-product-container` (component-938815) | 932.6 | 358 | 0/25 | full-bleed container | C09 |
| S04 | SEC-CATEGORIES | دسته‌بندی‌ها «لوازم مصرفی خودرو» (۱۰ اسلاید) | `container` + `.swiper-categories-slider-710525` | 1315.6 | 201.1 | 0/25 | 1450/12 | C08 |
| S05 | SEC-GRID-1 | گرید محصولات ساده «روغن موتور» (۱۵ کارت) | `.related-product-container` | 1541.7 | 386.5 | 0/25 | 1450/12 | C11 |
| S06 | SEC-BANNER-1TH | بنر میانی تک → `/products?discount=1` | `.banner-middle-1th` | 1953.2 | 98.7 | 0/25 | 1450/12 | C12 |
| S07 | SEC-SMART | محصولات هوشمند «محصولات پیشنهادی از دسته روغن موتور» (۴ اسلاید ۳تایی) | `.smart-product-container` (component-588972) | 2076.9 | 549.7 | 20/20 | full-bleed container | C13 |
| S08 | SEC-TIMED | پیشنهادات لحظه ای تایمردار | `container` (component-487291) | 2646.5 | 287.1 | 20/35 | 1450/12 | C06/C10 |
| S09 | SEC-COLUMNS-1 | ستون‌های محصول «محبوب ترین محصولات» (۱۲ کارت) | `.column-product-container` (component-402538) | 2968.7 | 464 | 0/25 | 1450/12 | C15 |
| S10 | SEC-AMAZING-2 | شگفت‌انگیز ۲ «محصولات ویژه» (۸ اسلاید) | `.amazing-product-container` (component-439282) | 3457.7 | 358 | 0/25 | full-bleed container | C09 |
| S11 | SEC-SINGLE | اسلایدر تک‌محصولی «لوازم مکانیکی» (۹ اسلاید) | `.single-product-slider` + `swiper-related-product-slider-672837` | 3840.7 | 451 | 0/25 | 1450/12 | C14 |
| S12 | SEC-COLUMNS-2 | ستون‌های محصول «پربازدید ترین محصولات» (۱۲ کارت) | `.column-product-container` (component-673187) | 4316.7 | 464 | 0/25 | 1450/12 | C15 |
| S13 | SEC-AMAZING-3 | شگفت‌انگیز ۳ «پرفروش ترین محصولات» (۱۰ اسلاید) | `.amazing-product-container` (component-515656) | 4805.7 | 358 | 0/25 | full-bleed container | C09 |
| S14 | SEC-GRID-2 | گرید محصولات ساده «هدلایت» (۱۵ کارت) | `.related-product-container` | 5188.7 | 386.5 | 0/25 | 1450/12 | C11 |
| S15 | SEC-BLOG | مقالات تصادفی (۱۲ اسلاید، ۴ در نما) | `.blog-article-image-box-container` | 5600.2 | 283.5 | 20/20 | full-bleed container | C16 |
| S16 | SEC-BRANDS | برند ها «Our Brands» (۱۲ اسلاید، ۷ در نما) | `container` + `.swiper-brands-slider-202563` | 5903.7 | 222 | 20/25 | 1450/12 | C17 |
| FOOTER | FOOTER | فوتر ۵ ستونه + خبرنامه + مجوزها | `footer.ft-footer` | 6180.6 | 529.8 | 30/15 | 1426 | C18 |
| FLOAT | FLOAT-SUPPORT | دکمه شناور پشتیبانی | `.support-floating-button` | fixed | 58×58 | — | fixed | C20 |
| MOBILE-NAV | BOTTOM-NAV | ناوبری پایین موبایل (فقط ≤767) | `.bottom-navigation-bar` | fixed | 71.5 | — | fixed | C19 |

**یادداشت کانتینر:** در measurements دسکتاپ، ۴ سکشن (indexes 3,10,13,15 = S03، S10، S13، S15) با margin 0 ثبت شده‌اند (full-bleed) با وجود شروع از x=235 — یعنی ردیف داخلی آنها داخل همان container 1450 است؛ در بازسازی این چهار سکشنِ amazing ×3 + blog با wrapper بدون margin اضافی و محتوا در container یکسان ساخته می‌شوند (h=358 شامل هدر سکشن + اسلایدر).

## ۳. معماری هر سکشن

برای هر سکشن: DOM Structure، Data Source، Responsive، Interaction، Assets:

### S00 — استوری‌ها (C04)
- **DOM:** `.stories-bar` → swiper (`swiper-stories-slider-JxSgQp1Qt8`) → ۱۴ اسلاید: دایره 102.2px + رینگ رنگی + متن زیر (11px).
- **داده:** ۱۴ استوری یکتا (`supplemental-extraction/stories-dedup.json`) — src از assets/product-images، href: null (کلیک ثبت نشده).
- **اسلایدر:** SPV 12/13، autoplay 3000، loop false، no nav/pagination (SLIDER_ARCHITECTURE.md #2).
- **هندسه @1920:** strip 1225.6×109.5 در 1280-capture؛ h سکشن 125.5.
- **مودال استوری:** ثبت شده اما رفتار کلیک Unverified → در فاز ۱ بدون مودال تعاملی.

### S01 — هیرو + پیشنهادات لحظه ای (C05)
- **DOM:** col-lg-8 → `swiper-main-slider-335511` (۳ اسلاید 809×300، effect fade، autoplay 7000، loop، pagination clickable) + col-lg-4 flash-offers box (بکس کمپین با تایمر و دکمه).
- **داده:** ۳ تصویر بنر hero از `assets/banners/` (alt: انواع لوازم یدکی خودرو / انواع دریل های برقی و لوازم مکانیکی / تخفیف های یلدایی)؛ href ثبت نشده (Unverified).
- **پس‌زمینه:** اسلایدر آبی؛ ارتفاع دقیق از اسکرین‌شات `desktop-1920x1080-first-fold.png`.

### S02 / S06 — بنرهای میانی (C07/C12)
- **S02:** دو `<a>` کنار هم؛ هر کدام img 1024×340 natural → rendered 600.8×199.5، `shadow-1`؛ links `/products?tag=دنا` و `/products`.
- **S06:** یک `<a>` → `/products?discount=1`؛ دسکتاپ img 2500×172 (rendered 1233.6×84.9، `d-none d-sm-block`) + موبایل img جدا (`d-block d-sm-none`).

### S03/S10/S13 — شگفت‌انگیز ×3 (C09)
- **DOM مشترک:** ستون کنار = لوگو-برچسب بخش + تایمر شمارش معکوس + دکمه «مشاهده محصولات» (`/products?vip=1`)؛ ستون اصلی = `swiper-amazing-product-slider-{938815|439282|515656}`.
- **تایمر:** `div.countdown-timer > div.timer` با ۴ span `shadow-1` (روز/ساعت/دقیقه/ثانیه — DOM order ثانیه/دقیقه/ساعت/روز) اعداد لاتین.
- **داده:** S03: ۱۰ اسلاید، S10: ۸، S13: ۱۰ (از snapshots amazing cards)؛ عنوان‌های سکشن: «محصولات تخفیف دار» / «محصولات ویژه» / «پرفروش ترین محصولات».
- **دسکتاپ/موبایل:** تصویر کنترلر 180×96.9 فقط `d-md-block d-none`؛ در موبایل عنوان 500/21.6 و کارت 366×412.

### S04 — دسته‌بندی‌ها (C08)
- **داده:** `data/categories.json` — ۱۰ دسته با ترتیب واقعی (لوازم مصرفی خودرو … لوازم مکانیکی)؛ تصویر دایره‌ای 109px؛ link `?cat=…`.
- **اسلایدر:** SPV 10 @≥1250، gap 15، autoplay 10000.

### S05/S14 — گرید محصولات (C11)
- **DOM:** `.related-product-container` → کارت‌های `card.product` (۱۵ ثبت‌شده در cards.json @1920: 225.2×292).
- **داده:** محصولات با `cardClass:"card product"` از snapshot + placement map؛ هدر سکشن: عنوان + `بیشتر` (cyan `#3ecaf6`).
- ساختار Bootstrap grid → بازسازی با CSS grid همان تعداد ستون در هر breakpoint.

### S07 — محصولات هوشمند (C13)
- **DOM:** `smart-product-container` → `swiper-smart-product-slider-588972` (۴ اسلاید × 3 SPV، 396.7px @1280)؛ کارت بزرگ با تصویر 100×100 r15، عنوان 15/700، قیمت 14/700.
- **هندسه @1920:** کارت 1426×549.7 (full-bleed عرضی).

### S08 — پیشنهادات لحظه ای تایمردار (C06/C10)
- **DOM:** ردیف: `sm-product-list-type-1` (بنری، کارت روغن موتوسل، قیمت 16/900 `rgb(0,96,255)`) + `swiper-related-product-slider-580757` (۸ اسلاید، 6 SPV، gap 3).
- تایمر سکشن + عنوان «پیشنهادات لحظه ای».
- نسبت ستون دقیق Unverified → مقایسه اسکرین‌شات.

### S09/S12 — ستون‌های محصول (C15)
- **DOM:** `.column-product-container` → کارت‌های افقی `card product-horizontal` (305.4×132 @1280 / 355.5×132 @1920، تصویر 65×65 r15 سمت راست)؛ هدر: «محبوب ترین محصولات» / «پربازدید ترین محصولات» + «بیشتر».
- ۱۲ کارت هر سکشن (24 در کل DOM).

### S11 — اسلایدر تک‌محصولی (C14)
- **DOM:** `.single-product-slider` → `swiper-related-product-slider-672837` (۹ اسلاید، 5 SPV، gap 15)؛ کارت 273.2×390 @1920، r30، عنوان center 14/400 maxH55، تصویر 180×180 r15، badge «محصول ویژه» یا «%».

### S15 — وبلاگ (C16)
- **DOM:** `blog-article-image-box-container` → `swiper-normal-article-slider-819899` (۱۲ اسلاید — ۹ مقاله snapshot + تکرارها)؛ کارت تصویری 293.8px، 4 SPV، gap 17.
- **داده:** ۹ رکورد blogs snapshot (blogs[0] = هدر «مقالات تصادفی» با href `/blog/articles?latest=1`)؛ ۵ تکرار همان مقاله «تاب داشتن سرسیلندر» — placement map از snapshot واقعی.

### S16 — برندها (C17)
- **DOM:** `swiper-brands-slider-202563` (۱۲ اسلاید، 7 SPV، autoplay 10000)؛ لوگوها h=70، `brands-widget__img`؛ ۱۲ برند واقعی با href `/brand/<slug>`.

## ۴. Visibility Matrix (سکشن × Viewport)

| سکشن | ≤767 (موبایل) | 768–1023 (تبلت) | ≥1024 (دسکتاپ) |
|---|---|---|---|
| H01 بنر کمپین | نسخه موبایل img (h≈28) | نسخه دسکتاپ (26.7 @768) | نسخه دسکتاپ (66.7 @1920) |
| H02 هدر | C03 mobile header (115px) | C02 desktop (161px @768) | C02 (121px @≥1024) |
| S00…S16 | همه visible (موبایل: ارتفاع‌ها در RESPONSIVE_ARCHITECTURE.md) | همه visible | همه visible |
| BOTTOM-NAV | visible | hidden @≥768 | hidden |
| FLOAT-SUPPORT | visible 55×55، right 20px | visible 58×58 | visible 58×58، right 28px |

## ۵. Dependencies

- هر سکشن: Data Provider (snapshot) + Slider infra (Swiper 11) + Asset map + Design tokens.
- وابستگی بین سکشنی: هیچ. ترتیب DOM مستقل از داده حفظ می‌شود.
- زنجیره: `page-wrapper → header-two → page-content → footer` + floating/bottom-nav (فقط موبایل).
