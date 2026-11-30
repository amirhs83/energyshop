# گزارش جامع مهندسی معکوس صفحه اصلی ویماشاپ

**آدرس مرجع:** https://car.vimascript.ir/ · **تاریخ:** 2026-11-30 · **Viewport مرجع:** 1920×1080 (DPR=1) · **زبان:** فارسی · **جهت:** RTL

---

## ۱. خلاصه اجرایی

صفحه اصلی ویماشاپ یک صفحه فروشگاهی سبک لاراولی با ارتفاع واقعی **۶,۷۲۵px** در ۱۹۲۰ است که شامل ۱۷ سکشن محتوایی، ۱۷ اسلایدر فعال Swiper، ۳۰ کارت محصول از ۷ نوع، فوتر ۴ ستونه ۵۲۹٫۸px و دو عنصر شناور است. هدر **sticky نیست** و منوی موبایل به‌صورت **dropdown** باز می‌شود. صفحه در عرض **۷۶۸px** بین نسخه موبایل و دسکتاپ جابه‌جا می‌شود (Bootstrap `md`).

## ۲. تکنولوژی‌های شناسایی‌شده

Laravel (کوکی سشن) · Vue 3 + Vite · Bootstrap 5 RTL · Swiper · RemixIcon · IRANYekanX · jQuery · SimpleBar · Toastify · JalaliDatePicker. جزئیات و شواهد: `TECHNOLOGY_REPORT.md`

## ۳. ساختار کامل صفحه اصلی (ترتیب واقعی بصری)

| # | سکشن | کلاس اصلی | ارتفاع (px) |
|---|---|---|---|
| — | نوار کمپین (تخفیف‌های نوروزی) | `.top-banner-section` | ۶۶٫۷ |
| — | هدر دسکتاپ (لوگو/جستجو/منو/تماس) | `.page-header` | ۱۲۱ (root: ۱۸۷٫۷) |
| ۰ | استوری‌ها (اسلایدر دایره‌ای) | `.swiper-stories-slider` | ۱۲۵٫۵ |
| ۱ | بنر بزرگ + پیشنهادات لحظه‌ای | `container` | ۳۰۱٫۷ |
| ۲ | دو بنر میانی (Dena+/Tara+) | `.banner-middle-2th` | ۲۳۲٫۸ |
| ۳ | پیشنهاد شگفت‌انگیز (۱) | `.amazing-product-container` | ۳۵۸ |
| ۴ | لوازم مصرفی خودرو (دسته‌ها) | `container` | ۲۰۱٫۱ |
| ۵ | گرید محصولات ساده (کارت‌های `card.product`) | `container` | ۳۸۶٫۵ |
| ۶ | بنر میانی تک | `.banner-middle-1th` | ۹۸٫۷ |
| ۷ | محصولات هوشمند | `.smart-product-container` | ۵۴۹٫۷ |
| ۸ | پیشنهادات لحظه‌ای (کاروسل تایمردار) | `container` | ۲۸۷٫۱ |
| ۹ | ستون‌های محصول (۱) | `.column-product-container` | ۴۶۴ |
| ۱۰ | پیشنهاد شگفت‌انگیز (۲) | `.amazing-product-container` | ۳۵۸ |
| ۱۱ | اسلایدر تک‌محصولی | `container` | ۴۵۱ |
| ۱۲ | ستون‌های محصول (۲) | `.column-product-container` | ۴۶۴ |
| ۱۳ | پیشنهاد شگفت‌انگیز (۳) | `.amazing-product-container` | ۳۵۸ |
| ۱۴ | گرید محصولات ساده (۲) | `container` | ۳۸۶٫۵ |
| ۱۵ | مقالات تصادفی (وبلاگ) | `.blog-article-image-box-container` | ۲۸۳٫۵ |
| ۱۶ | برندها | `container` | ۲۲۲ |
| — | فوتر | `footer.ft-footer` | ۵۲۹٫۸ |

داده کامل سکشن‌ها: `data/homepage-inventory.json` و `measurements/desktop/desktop-1920x1080-measurements.json`

## ۴. فهرست کامپوننت‌ها (۲۰ مورد)

`components/component-index.json` — از C01 تا C20 با نوع، توضیح، visibility (دسکتاپ/تبلت/موبایل) و مسیر فایل مشخصات.

## ۵. سیستم طراحی استخراج‌شده

- **رنگ‌ها:** ۷۳۵ مقدار رنگ یکتا در CSS (`design-system/colors-css-usage.json`)؛ رنگ‌های کلیدی Computed: پس‌زمینه بدنه `rgb(242,245,252)`، کارت‌ها سفید، متن اصلی `rgb(33,37,41)`، پس‌زمینه کارت شگفت‌انگیز `rgb(232,236,240)`
- **تایپوگرافی:** فونت رندرشده واقعی = **IranYekanX** (دو variant: `IranYekanX` و `IranYekanX, tahoma`). مقیاس: ۱۴px (۷۴۹ گره)، ۱۳px (۲۱۸)، ۱۲px (۱۷۰)، ۱۱px (۱۰۴)… وزن‌ها: 400/500/700. (`design-system/typography-usage.json`)
- **فاصله‌ها:** padding کانتینر ۱۲px، gap بین کارت‌ها ۱۵px در اسلایدرهای محصول (`design-system/spacing.json`)
- **Border Radius:** کارت شگفت‌انگیز ۲۰px، تصویر کارت ساده ۱۵px، جستجو گرد کامل
- **سایه‌ها:** `shadow-1` = `0 3px 5px rgba(...)` (`design-system/shadows.json`)
- **Breakpoint واقعی:** ۷۶۸px (`measurements/breakpoint-analysis.json`) — اسکن ۳۰ عرض

## ۶. گزارش هندسی و اندازه‌گیری‌ها (۱۹۲۰×۱۰۸۰)

| مورد | مقدار واقعی |
|---|---|
| کانتینر اصلی | max-width **1450px**، margin 235px در ۱۹۲۰، padding داخلی ۱۲px |
| هدر کل (root) | ۱۸۷٫۷px = بنر ۶۶٫۷ + هدر ۱۲۱ |
| لوگو | ۱۲۵٫۴×۳۸ (موبایل: ۱۰۵٫۶×۳۲) |
| جستجو | ۶۰۵٫۶×۵۰، placeholder «جستجوی سراسری ...» |
| کارت شگفت‌انگیز | ۱۶۵٫۲×۳۵۸ در اسلایدر ۶-تایی، radius 20px، bg `rgb(232,236,240)` |
| کارت ساده (related) | ۱۹۱٫۸×۲۹۲، تصویر ۱۳۰×۱۳۰ با radius 15px |
| کارت ستونی (column) | ۳۰۵٫۴×۱۳۲ (افقی: تصویر راست، متن چپ) |
| فوتر | ۵۲۹٫۸px، داخل کانتینر ۱۴۲۶px |
| دکمه شناور پشتیبانی | ۵۸×۵۸، fixed، z-index 9999 |
| ناوبری پایین موبایل | ۳۹۳×۷۱٫۵، fixed bottom، z-index 1000 |

اندازه‌گیری کامل ۱۳ Viewport در `measurements/{desktop,tablet,mobile}/`.

## ۷. سیستم تایپوگرافی

- عناوین محصولات: ۱۳px / وزن 500 / line-height 21.6px / max-height 46px (دو خط، overflow hidden)
- عنوان کارت شگفت‌انگیز: ۱۴px / 400 / lh 24px
- قیمت: `product-price-now fw-bold lts-05` — **چپ‌چین**، اعداد لاتین با جداکننده کاما («700,000»)
- قیمت جایگزین: «استعلام موجودی» برای محصولات بدون قیمت عمومی
- درصد تخفیف: badge قرمز با عدد درصد
- جزئیات کامل: `design-system/typography.json`

## ۸. سیستم رنگ‌بندی

- بدنه: `rgb(242, 245, 252)` (#F2F5FC خاکستری-آبی بسیار روشن)
- بنر کمپین بالای صفحه: نارنجی (`screenshot: desktop-top-banner.png`)
- کارت شگفت‌انگیز: زمینه `rgb(232,236,240)` + accent نارنجی
- فایل کامل ۷۳۵ رنگ: `design-system/colors-css-usage.json`

## ۹. معماری کارت محصولات (۷ نوع)

| نوع | سلکتور | تعداد در صفحه | ابعاد (w×h) | ویژگی‌های متمایز |
|---|---|---|---|---|
| شگفت‌انگیز | `.amazing-product--card` | ۳×(۱۰ اسلاید) | ۱۶۵٫۲×۳۵۸ | bg خاکستری، تایمر، badge تخفیف، دکمه مشاهده همه |
| هوشمند | `.smart-product--card` | ۱×(۴ اسلاید) | ۳۹۶٫۷×— | اسلایدر بزرگ ۳-تایی |
| ساده | `.related-product-container .card` | ۱۵ | ۱۹۱٫۸×۲۹۲ | تصویر ۱۳۰×۱۳۰ radius 15px |
| تک‌اسلایدری | `.single-product-slider .card` | ۹ | — | کاروسل عمودی/افقی |
| استوری | `.story-product` | ۸ | ۱۰۲×— | دایره‌ای با رینگ رنگی |
| لیست sm | `.sm-product-list-type-1` | ۱ | — | ردیف افقی بنری |
| ستونی | `.column-product-container .card` | ۲۴ | ۳۰۵٫۴×۱۳۲ | کارت افقی دو ستونه |

حالت‌های ثبت‌شده: عادی، تخفیف‌دار (badge درصد، قیمت خط‌خورده)، «استعلام موجودی»، hover (`screenshots/components/desktop-product-card-hover.png`). تفاوت دسکتاپ/موبایل: `components/product-cards/mobile-card-analysis.json`

## ۱۰. معماری دسته‌بندی‌ها

اسلایدر ۱۰-تایی با autoplay 10000ms، تصویر دایره‌ای ۱۰۹px، gap 15px. دسته‌های واقعی: لوازم مصرفی خودرو، لوازم یدکی خودرو، لوازم صوتی و تصویری، لوازم جانبی خودرو، … (`data/categories.json` + `components/categories/categories-analysis.json`)

## ۱۱. معماری هدر و ناوبری

**دسکتاپ (۱۲۱px):** ردیف میانی ۷۵px (col-md-2: لوگو + آیکون‌های دارک‌مود/اکانت/سبد با badge «0»؛ col-md-8: جستجو + دکمه «آرشیو محصولات») + ردیف پایینی ۴۶px (منوی اصلی: دسته‌بندی ها، صفحه نخست، مجله، فروشنده شوید، پرسش‌های متداول، تماس با ما + شماره 02144245057)
**موبایل (۱۱۵px + بنر ۲۸px):** همبرگر (۴۰×۴۰) + لوگو ۱۰۵٫۶×۳۲ + جستجوی ۳۶۶×۴۲ + dropdown منو (۱۶۰×۲۵۷٫۵)
**sticky نیست** — مدرک: `behavior/sticky-elements.json`
جزئیات کامل: `components/header/desktop-header-analysis.json`, `mobile-header-analysis.json`, `mobile-bottom-navigation.json`

## ۱۲. ساختار بنرها و اسلایدرها (۱۷ اسلایدر)

| اسلایدر | اسلاید | اندازه اسلاید | autoplay |
|---|---|---|---|
| main-slider (هیرو) | ۳ | ۸۰۹px | 7000ms |
| stories | ۱۴ | ۱۰۲٫۲px | 3000ms |
| amazing (×۳) | ۱۰ | ۱۶۵٫۲px | 15000ms |
| categories | ۱۰ | ۱۰۹٫۱px | 10000ms |
| related-product (×۴) | ۷-۱۲ | ۱۹۱٫۸–۲۳۳px | 8000ms |
| smart-product | ۴ | ۳۹۶٫۷px | 8000ms |
| brands | ۱۲ | ۱۵۸px | 10000ms |
| blog articles | ۱۲ | ۲۹۳٫۸px | 8000ms |

پارامترهای کامل Swiper شامل breakpoints: `behavior/sliders.json`

## ۱۳. گزارش نسخه دسکتاپ

ارتفاع صفحه ۶۷۲۵px، کانتینر ۱۴۵۰px، منوی دسکتاپ فعال، bottom-nav مخفی. جزئیات: `measurements/desktop/`

## ۱۴. گزارش نسخه تبلت

ارتفاع صفحه ۸۰۹۱px (۸۳۴×۱۱۹۴)، هدر دسکتاپ فعال، bottom-nav مخفی، ستون‌های کارت کمتر. جزئیات: `measurements/tablet/`

## ۱۵. گزارش نسخه موبایل

ارتفاع صفحه ۱۰۰۳۵px (۳۹۰)، هدر responsive + bottom-nav ثابت + جستجوی all-width، dropdown منو، floating support 55×55. جزئیات: `measurements/mobile/`, `components/header/mobile-header-analysis.json`

## ۱۶. Breakpointهای واقعی

**۷۶۸px** (Bootstrap md): سوییچ هدر دسکتاپ↔موبایل، ظاهر/محو bottom-nav. تغییرات ستون‌بندی در ۵۷۶ و ۹۹۲ نیز مشاهده شد. فایل: `measurements/breakpoint-analysis.json` (اسکن ۳۰ عرض + transitions)

## ۱۷. منابع گرافیکی

۸۸ asset یکتا با URL اصلی، ابعاد natural/rendered، SHA-256: `assets/asset-manifest.json`. ۲۲ فایل فونت: `assets/fonts/font-manifest.json`

## ۱۸. ساختار داده‌های عمومی

Snapshot کامل محتوا (عنوان، URL، تصویر، قیمت، تخفیف، موجودی): `data/homepage-snapshot.json` (دسکتاپ) و `homepage-snapshot-mobile.json` (موبایل). **هیچ endpoint عمومی fetch/XHR** یافت نشد → داده Server-Side است.

## ۱۹. رفتارهای تعاملی

- منوی موبایل: dropdown زیر همبرگر (`behavior/mobile-navigation-panel.json`)
- hover کارت محصول: shadow تغییر (`screenshots/components/desktop-product-card-hover.png`)
- اسلایدرها: drag/swipe/autoplay فعال
- دکمه «آرشیو محصولات»: **ناوبری** به صفحه آرشیو (نه مگا-منو) — `components/navigation/mega-menu-open.json`
- دارک‌مود: آیکون `ri-moon-line` در هدر (`body#light`)

## ۲۰. اسکرین‌شات‌های مرجع

۴۹ اسکرین‌شات: `screenshots/screenshot-manifest.json`

## ۲۱. گزارش وابستگی‌های خارجی

تمام منابع از همان دامنه `car.vimascript.ir` بارگذاری می‌شوند (CSS/JS/تصویر/فونت). وابستگی CDN خارجی یافت نشد. `data/network-manifest.json`

## ۲۲. گزارش محدودیت‌ها

`LIMITATIONS.md` — مهم‌ترین: چالش کوکی JS روی HTTP خام، عدم دسترسی به CSSOM مرورگر برای matched-rules عمیق، عدم وجود endpoint عمومی داده، قطع ارتباط دکمه استوری (ویجت وابسته به تعامل).

## ۲۳. گزارش اعتبارسنجی

`VALIDATION_REPORT.md` — وضعیت VERIFIED/PARTIALLY/UNAVAILABLE/NOT APPLICABLE برای هر مورد.

## ۲۴. مسیر فایل‌های تولیدشده

`extraction-manifest.json` — ۲۶۵ فایل.

## ۲۵. اطلاعات مورد نیاز برای شروع مرحله دوم

`IMPLEMENTATION_HANDOFF.md` — معماری، Design Tokenها، محدودیت‌های پیاده‌سازی و معیارهای پذیرش بصری.
