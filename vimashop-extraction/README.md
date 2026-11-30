# VIMASHOP EXTRACTION — مهندسی معکوس کامل صفحه اصلی

**منبع:** https://car.vimascript.ir/
**تاریخ استخراج:** 2026-11-30
**محدوده:** صفحه اصلی (Complete Homepage)
**فاز:** استخراج و مستندسازی — بدون بازطراحی و بدون پیاده‌سازی

---

## اصل بنیادی پروژه

**Extract Everything. Assume Nothing. Redesign Nothing.**

تمام داده‌های این پوشه از رفتار واقعی مرورگر، DOM رندرشده، Computed Styleها و فایل‌های CSS عمومی سایت مرجع استخراج شده‌اند. هیچ مقداری حدس زده نشده و هیچ داده ساختگی تولید نشده است.

## خلاصه اجرایی

سایت مرجع یک فروشگاه اینترنتی **لاراولی (Laravel)** با فرانت‌اند **Vue 3 + Vite** و **Bootstrap 5 (RTL)** است که با فونت **IRANYekanX** و آیکون‌های **RemixIcon** ساخته شده و اسلایدرهای آن با **Swiper** کار می‌کنند. صفحه اصلی شامل ۱۷ سکشن محتوایی، ۲۰ کامپوننت منطقی، ۱۷ اسلایدر فعال، ۳۰ کارت محصول از ۷ نوع مختلف است.

## ساختار پوشه‌ها

```text
vimashop-extraction/
├── README.md                      ← همین فایل
├── EXTRACTION_REPORT.md           ← گزارش جامع ۲۷ بخشی
├── IMPLEMENTATION_HANDOFF.md      ← سند انتقال به مرحله پیاده‌سازی
├── LIMITATIONS.md                 ← محدودیت‌های دسترسی و استخراج
├── VALIDATION_REPORT.md           ← وضعیت اعتبارسنجی هر مورد
├── TECHNOLOGY_REPORT.md           ← تکنولوژی‌های شناسایی‌شده با شواهد
├── ENVIRONMENT.json               ← مشخصات محیط اجرایی استخراج
├── extraction-manifest.json       ← فهرست همه ۲۶۵ فایل خروجی
│
├── source/
│   ├── original-response.html     ← پاسخ اولیه HTTP (صفحه چالش کوکی)
│   ├── rendered-dom.html          ← DOM نهایی رندرشده (856KB)
│   ├── stylesheets/               ← ۱۰ فایل CSS واقعی سایت + مانیفست
│   ├── public-scripts/            ← (فهرست اسکریپت‌ها در TECHNOLOGY_REPORT)
│   └── dom-sections/              ← ساختار سکشن‌ها در data/
│
├── assets/
│   ├── logos/                     ← لوگوها، برندها، نشان‌های اعتماد
│   ├── product-images/            ← تصاویر محصولات/استوری‌ها/مقالات
│   ├── category-images/           ← تصاویر دسته‌بندی‌ها
│   ├── banners/                   ← بنرهای اصلی و میانی
│   ├── fonts/                     ← ۲۲ فایل فونت (IRANYekanX/RemixIcon/AdobeClean)
│   └── asset-manifest.json        ← ۸۸ asset یکتا با SHA-256
│
├── screenshots/
│   ├── desktop/                   ← fullpage در ۵ عرض دسکتاپ
│   ├── tablet/                    ← fullpage در ۲ عرض تبلت
│   ├── mobile/                    ← fullpage در ۶ عرض موبایل
│   ├── first-fold/                ← فولد اول همه Viewportها
│   ├── components/                ← ۱۷ اسکرین‌شات کامپوننت/کارت/هدر/فوتر
│   ├── interactions/              ← منوی موبایل باز در ۶ عرض
│   └── screenshot-manifest.json   ← ۴۹ اسکرین‌شات با متادیتا
│
├── design-system/
│   ├── colors.json / colors-css-usage.json   ← ۷۳۵ رنگ با شمارش استفاده
│   ├── typography.json / typography-usage.json ← IRANYekanX + مقیاس واقعی
│   ├── spacing.json / grid.json / containers.json
│   ├── borders.json / shadows.json / z-index.json / visual-effects.json
│   ├── animations.json            ← ۳۱ keyframe واقعی
│   ├── breakpoints.json / css-variables.json / font-faces.json
│   └── computed-styles-key-elements.json
│
├── components/
│   ├── component-index.json       ← ۲۰ کامپوننت با ترتیب واقعی
│   ├── header/                    ← تحلیل دسکتاپ/موبایل + ناوبری پایین موبایل
│   ├── navigation/                ← دکمه آرشیو محصولات + رفتار مگا-منو
│   ├── product-cards/             ← تحلیل ۷ نوع کارت در دسکتاپ و موبایل
│   ├── banners/  categories/  footer/  floating-elements/
│   └── search/ hero/ sliders/ special-offers/ trust-elements/ blog/
│
├── data/
│   ├── homepage-snapshot.json     ← Snapshot کامل محتوا (۳۰ محصول و …)
│   ├── homepage-snapshot-mobile.json
│   ├── products.json / categories.json / banners.json / navigation.json
│   ├── api-endpoints.json         ← هیچ endpoint عمومی fetch/xhr فعال یافت نشد
│   ├── network-manifest.json      ← ۱۵۲ درخواست واقعی بارگذاری
│   └── homepage-inventory.json / top-level-structure.json
│
├── measurements/
│   ├── desktop/  tablet/  mobile/ ← اندازه‌گیری ۱۳ Viewport (۲ فایل هر کدام)
│   └── breakpoint-analysis.json   ← اسکن ۳۰ عرض + Breakpoint واقعی ۷۶۸px
│
├── behavior/
│   ├── rtl-analysis.json          ← یافته‌های کلیدی RTL
│   ├── sliders.json               ← ۱۷ اسلایدر با پارامترهای Swiper
│   ├── sticky-elements.json       ← هدر sticky نیست (مدرک)
│   ├── mobile-drawer.json / mobile-navigation-open.json / mobile-navigation-panel.json
│   └── loading-states.json
│
├── performance/
│   ├── performance-report.json    ← Navigation Timing + CLS + شمارش منابع
│   └── loading-analysis.md
│
└── scripts/                       ← ۱۲ اسکریپت استخراج قابل تکرار
```

## دستور اجرای مجدد اسکریپت‌ها

```bash
# پیش‌نیاز: playwright 1.57 (NODE_PATH ریشه global npm)
cd vimashop-extraction/scripts

# فاز ۱-۳: کشف، تکنولوژی، HTML/DOM
NODE_PATH=/home/z/.npm-global/lib/node_modules node extract.js

# فاز ۵-۷ + ۲۱: CSS، تایپوگرافی، رنگ
NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-css.js
node merge-css-analysis.js          # ادغام دو فایل CSS دیرگرفته‌شده
node generate-tokens.js             # تولید Design Tokenها

# فاز ۴ + ۹-۱۱ + ۱۲ + ۱۹: اندازه‌گیری و کامپوننت‌ها
NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-measurements.js   # نسخه کامل
NODE_PATH=/home/z/.npm-global/lib/node_modules node measure-viewport.js <name> <w> <h> <desktop|mobile> <0|1> <dsf>   # تک‌Viewport
NODE_PATH=/home/z/.npm-global/lib/node_modules node deep-mobile.js

# فاز ۸: Assetها
NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-assets.js

# فاز ۱۷ + Breakpoint
NODE_PATH=/home/z/.npm-global/lib/node_modules node extract-performance.js
NODE_PATH=/home/z/.npm-global/lib/node_modules node breakpoint-analysis.js

# فاز ۱۸: اسکرین‌شات‌ها
NODE_PATH=/home/z/.npm-global/lib/node_modules node capture-screenshots.js desktop|tablet|mobile|components

# اسکریپت‌های کمکی مرورگر زنده (agent-browser)
bash eval-to-file.sh evals/<name>.js <output>.json
```

## امنیت و Read-Only بودن

تمام عملیات فقط-خواندنی بوده است: هیچ سفارشی ثبت نشده، هیچ فرمی ارسال نشده، هیچ حسابی ساخته نشده، هیچ وضعیت سمت سروری تغییر نکرده است. درخواست‌ها کنترل‌شده و در حد بارگذاری عادی صفحه بوده‌اند.
