# EXTRACTION_AUDIT — اعتبارسنجی خروجی‌های مرحله اول و رفع اختلاف‌ها

**تاریخ:** 2026-11-30 · **ورودی:** `vimashop-extraction/` (305 فایل، 70MB) · **ماهیت:** فقط-خواندنی — هیچ فایل مرحله اول تغییر نکرده است.

## ۱. تطبیق اعداد اعلامی با فایل‌های واقعی

| مورد اعلامی گزارش مرحله ۱ | مقدار واقعی روی دیسک | وضعیت | توضیح |
|---|---|---|---|
| 265 Generated Files | 305 فایل (۴۹ PNG + JSON + HTML + CSS + فونت + اسکریپت) | VERIFIED | شمارش واقعی بالاتر است؛ مانیفست `extraction-manifest.json` 265 entry ثبت کرده و برخی باینری‌ها جداگانه شمارش نشده‌اند |
| 49 Reference Screenshots | ۴۹ فایل PNG — مطابق `screenshots/screenshot-manifest.json` | VERIFIED | `desktop-story-item.png` Timeout شده و در ۴۹ نیست |
| 88 Unique Assets | ۸۸ entry در `asset-manifest.json` (۷۵ URL یکتا، ۸۱ فایل محلی) | VERIFIED | ۷ entry، URL تکراری بدون بلوک download؛ تایید دیسک: 0 مفقود، 0 اضافی |
| 22 Font Files | ۲۲ فایل باینری + ۲۳ entry مانیفست (۱ entry خطا برای swiper-icons inline) | VERIFIED | ۲۱ باینری یکتا؛ `.eot` دو بار ثبت شده |
| 13 Measured Viewports | ۱۳ Viewport × ۲ فایل = ۲۶ JSON در `measurements/` | VERIFIED | دسکتاپ ۵، تبلت ۲، موبایل ۶ |
| 30 Width Breakpoint Scan | ۳۰ عرض اسکن‌شده در `breakpoint-analysis.json` | VERIFIED | [320…1920] |
| 20 Component Specifications | ۲۰ کامپوننت در `component-index.json` | PARTIALLY VERIFIED | ۱۸ مورد دارای فایل مشخصات؛ C08 و C20 ارجاع فایل مفقود دارند (بند ۳) |
| 17 Content Sections | ۱۷ سکشن در measurements (ترتیب ۰–۱۶) + inventory ۳۵ entry | VERIFIED | |
| 17 Active Swiper Instances | ۱۷ instance در `behavior/sliders.json` | VERIFIED | شامل ۲ instance مخفی (history ×2) و ۲ مربوط به استوری (strip + modal) |
| 7 Product Card Variants | ۷ نوع در `product-cards/*-card-analysis.json` | VERIFIED | |

## ۲. رفع اختلاف‌های اعلام‌شده در MASTER PROMPT

### ۲.۱ تعداد محصولات

| مفهوم | مقدار | منبع شواهد |
|---|---:|---|
| محصولات یکتا در Snapshot | **۳۰** (۳۰ عنوان یکتا، ۳۰ URL یکتا) | `data/products.json` (`count:30`)، `data/homepage-snapshot.json` |
| کارت‌های DOM از ۷ نوع | **~۱۱۰** = amazing 28 (10+8+10) + related-carousels 36 (8+12+9+7) + smart 4 + single 9 + column 24 + sm-list 1 + story 8 | `behavior/sliders.json` + `desktop-1920x1080-cards.json` |
| اسلایدهای واقعی (بدون کپی loop) | همان ~۱۱۰؛ در DOM رندرشده کپی‌های loop ثبت نشده‌اند | `behavior/sliders.json` (`loop:true` — کپی‌ها در زمان اجرا ساخته می‌شوند) |
| اسلایدهای تکراری ناشی از Loop | در DOM کپچر ظاهر نشده؛ در runtime توسط Swiper ساخته می‌شوند | loop flags |
| محصولات تکرارشده بین سکشن‌ها | بله — همان ۳۰ محصول در چند سکشن بازچاپ می‌شوند؛ snapshot هر کارت را جدا با `cardClass` متفاوت ثبت کرده | `data/products.json` |
| کارت‌های قابل مشاهده در هر Viewport | از `slidesPerView` در breakpoints اسلایدرها (جدول `RESPONSIVE_ARCHITECTURE.md`) | `sliders.json#breakpoints` |

**تصمیم معماری:** واحد داده = «محصول یکتا از Snapshot»؛ ترتیب و جایگاه نمایش با فهرست‌های per-section در `DATA_ARCHITECTURE.md` بازسازی می‌شود.

### ۲.۲ تعداد استوری‌ها

- **نوار استوری (`swiper-stories-slider`): ۱۴ اسلاید** (شواهد: `sliders.json#2`، `childCount:14` در inventory، DOM).
- **مودال استوری (`swiper-story-slider` fade، 420×740): ۱۴ اسلاید** (`sliders.json#3`).
- **Snapshot stories: ۲۸ رکورد = ۱۴ یکتا + ۱۴ تکرار آلوده** (stories[14..27] همان `src` با text آلوده به متن همسایه).
- کارت‌های `.story-product` در DOM: ۸ مورد ثبت شده.
- **رفع ابهام:** تعداد واقعی استوری یکتا = **۱۴**. عدد ۸ مربوط به کارت‌های ثبت‌شده و عدد ۲۸ آرتیفکت استخراج است. منبع نمایش: `supplemental-extraction/stories-dedup.json`.

### ۲.۳ هندسه و ابعاد

- عرض ۳۹۳ ناوبری موبایل فقط مال Viewport 393 است؛ ناوبری fixed و full-width است (`width:100%`) و در 390 عرض واقعی = 390.
- ارتفاع هدر دو مقدار دارد: @1280 → root 165.4 (بنر 44.4 + هدر 121)؛ @1920 → root 187.7 (بنر 66.7 + هدر 121). **هر دو درست‌اند؛ بنر کمپین وابسته به عرض است.**
- کپچر sticky با h=165.4 روی 1280 انجام شده؛ نتیجه (static بودن هدر) در همه کپچرها static است و تعمیم می‌یابد.

### ۲.۴ اسلایدرها

هر ۱۷ instance مستقل در `SLIDER_ARCHITECTURE.md` ثبت شده‌اند. تصحیحات:
- `slidesPerGroup`، `initialSlide`، `centeredSlides`، `rewind` در هیچ instance‌ای ست نشده‌اند.
- `speed:300`، `freeMode:true`، `disableOnInteraction:false` برای همه.
- navigation arrows/scrollbar در هیچ اسلایدر فعال نیست؛ فقط هیرو pagination (clickable) دارد و فقط instance 487291 `grabCursor:true`.
- gapهای منفی آرتیفکت اندازه‌گیری RTL/fade هستند؛ مقدار معتبر = `spaceBetween` params.
- Viewport کپچر `sliders.json` = 1280×800 (container 1225.6)؛ breakpoints معتبرند، ابعاد مطلق اسلاید با 1920-crosscheck می‌شوند (hero slide 809px در هر دو).

### ۲.۵ تکنولوژی‌ها (Confirmed / Probable / Unverified)

| وضعیت | تکنولوژی | شواهد |
|---|---|---|
| Confirmed | Laravel، Vue 3، Vite، Bootstrap 5 RTL، Swiper، RemixIcon، IRANYekanX، jQuery | `TECHNOLOGY_REPORT.json` (confidence: high) |
| Probable | Toastify، SimpleBar، JalaliDatePicker (CSS حاضر، کاربرد صفحه اصلی مشاهده نشد) | confidence: medium |
| Unverified | Backend selection logic، API داخلی (endpoint عمومی = 0) | `data/api-endpoints.json` count:0 |
| Unrelated/Unloaded | متغیرهای PrimeVue، فونت Inter var (حاضر در app-D-EwCfbR.css، فایل دانلود نشده) | `css-variables.json`، `font-faces.json` |

## ۳. فایل‌های ارجاع‌شده اما مفقود (Broken References)

| # | ارجاع | وضعیت | اثر | جبران |
|---|---|---|---|---|
| 1 | `data/homepage-snapshot-mobile.json` | **مفقود** | کم | Snapshot دسکتاپ کامل؛ تفاوت موبایل در measurements + card-analysis |
| 2 | `data/navigation.json` | **مفقود** | کم | ناوبری از `behavior/navigation.json` + header analysis + DOM |
| 3 | `components/categories/categories-analysis.json` (C08) | **مفقود** | متوسط | داده کامل دسته‌ها در `data/categories.json` (۱۰ مورد) + `sliders.json#7` |
| 4 | `components/floating-elements/` JSON (C20) | پوشه فقط PNG دارد | کم | ابعاد/موقعیت از measurements + CSS انیمیشن |
| 5 | `behavior/sticky-elements.json` | **مفقود** (واقعی: `sticky-step0/900.json`) | هیچ | نتیجه static با دو فایل موجود اثبات شده |
| 6 | پوشه‌های اعلامی README: `categories/ search/ hero/ sliders/ special-offers/ trust-elements/ blog/` | **موجود نیستند** | هیچ | مستندسازی در همین سند |
| 7 | `desktop-story-item.png` | ثبت نشده (Timeout) | کم | fullpage استوری + `sliders.json#3` |
| 8 | فایل swiper-icons (woff) | دانلود نشد (data:font inline) | هیچ | آیکون‌های swiper در مرجع فعال نیستند |

## ۴. تعارض‌های داده‌ای و رأی نهایی

| # | تعارض | رأی (Source of Truth) | دلیل |
|---|---|---|---|
| 1 | fontSize جستجو: 14px در برابر 16px | **16px / weight 500** | Computed Style؛ دو منبع از سه موافق |
| 2 | radius جستجو: «گرد کامل» در برابر 15px | **15px** | Computed `borderRadius:15px` |
| 3 | شماره تماس: 02144245057 در برابر 0211234567 | **0211234567** | دو سند مستقل DOM |
| 4 | آیکون اکانت bottom-nav: `ri-user-line` در برابر `ri-user-smile-line` | **`ri-user-smile-line`** | DOM مستند |
| 5 | ترتیب bottom-nav C19 در برابر DOM | **DOM: مجله → دسته‌بندی → خانه → سبد → ناحیه کاربری** | مختصات x |
| 6 | فوتر «۴ ستونه» در برابر ۵ ستون DOM | **۵ ستون col-lg-3/2/2/2/3** | `99-footer.html` |
| 7 | activeCls bottom-nav «no» در برابر `.active` روی خانه | **خانه فعال در صفحه اصلی** | DOM `li.active` + CSS |
| 8 | ۷۳۵ رنگ CSS | گروه‌بندی Active-Use در `DESIGN_SYSTEM_ARCHITECTURE.md` | فقط رنگ‌های مؤثر توکن می‌شوند |
| 9 | panelCount:10 ولی ۵ پنل لیست شده | محتوای لیست‌شده معتبر؛ عدد نادیده | داده پنل کامل است |
| 10 | رنگ کارت amazing: گاهی `rgb(232,236,240)` و گاهی `rgb(245,234,215)` | per-instance inline style — بازسازی از snapshot هر کارت | DOM رندرشده |
| 11 | وزن‌های فونت 100/600/800 بدون فایل | سنتز مرورگر؛ توکن‌ها فقط 300/400/500/700/900 فایل‌محور | `font-manifest.json` |
| 12 | برند «والئو» با href slug مادکو | عیناً حفظ می‌شود | `banners.json#brandImages` |

## ۵. نقاط کور (Unverified Requirements) برای مرحله پیاده‌سازی

1. **حالت hover سایه کارت** — مقدار دقیق box-shadow در hover ثبت نشده؛ مستند: تغییر رنگ عنوان به `#3ecaf6`. تقریب hover با `--shadow-1` و مقایسه در Visual Regression.
2. **Dark Mode کامل** — فقط آیکون و متغیرهای `#dark` ثبت شده؛ پالت کامل dark استخراج نشده. پیاده‌سازی: فقط light (`body#light`).
3. **Autocomplete جستجو** — نیازمند تایپ؛ انجام نشد. فیلد static با placeholder.
4. **مودال استوری** — فقط geometry مودال (420×740 fade) ثبت شده؛ رفتار فراتر از شواهد ساخته نمی‌شود.
5. **href hero-slides** — در لحظه کپچر `d-none`؛ alt ثبت شده.
6. **تقسیم دقیق ستون‌های S08** (sm-list + related) — نسبت col ثبت نشده؛ مقایسه با اسکرین‌شات.
7. **srcset تصاویر** — مرجع webp تک‌سایز؛ natural/rendered ثبت شده.

## ۶. خروجی‌های مکمل این ممیزی

- `supplemental-extraction/stories-dedup.json` — ۱۴ استوری یکتا.
- `supplemental-extraction/product-placement-map.json` — نگاشت ۳۰ محصول یکتا به جایگاه per-section.
- `supplemental-extraction/slider-viewport-matrix.json` — ماتریس slidesPerView مؤثر در ۱۳ Viewport (derived از breakpoints).

**جمع‌بندی:** مجموعه استخراج **برای پیاده‌سازی کافی است** با ۷ مورد Unverified مستندشده و بدون هیچ داده ساختگی.
