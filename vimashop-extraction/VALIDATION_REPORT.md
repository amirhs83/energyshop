# VALIDATION REPORT — اعتبارسنجی استخراج

**تاریخ:** 2026-11-30 · هر مورد با وضعیت، دلیل، شواهد و مسیر فایل مرتبط.

| # | مورد | وضعیت | شواهد / مسیر فایل |
|---|---|---|---|
| 1 | شناسایی تمام بخش‌های صفحه اصلی | VERIFIED | ۱۷ سکشن + هدر/فوتر/شناور — `data/homepage-inventory.json` (۳۵ entry) |
| 2 | ثبت ترتیب واقعی بخش‌ها | VERIFIED | `data/top-level-structure.json` + `measurements/desktop/desktop-1920x1080-measurements.json` (sections order 0–16) |
| 3 | استخراج ساختار DOM | VERIFIED | `source/rendered-dom.html` (856KB) |
| 4 | ذخیره HTML اولیه | PARTIALLY VERIFIED | پاسخ خام = صفحه چالش کوکی (`source/original-response.html`)؛ HTML واقعی ۵۳۷۰۴B در network log (`data/network-manifest.json`) |
| 5 | شناسایی CSSهای مؤثر | VERIFIED | ۱۰ فایل CSS کامل دانلود شد — `source/stylesheets/` + manifest |
| 6 | استخراج Computed Styles | PARTIALLY VERIFIED | ۱۷ عنصر کلیدی — `design-system/computed-styles-key-elements.json` (matched-rules کامل CDP انجام نشد) |
| 7 | ثبت اندازه‌های واقعی | VERIFIED | ۱۳ Viewport × ۲ فایل — `measurements/` |
| 8 | شناسایی فونت‌ها | VERIFIED | ۱۵ font-face — `design-system/font-faces.json` |
| 9 | فونت‌های واقعاً رندرشده | VERIFIED | TreeWalker روی ۴۰۰۰ گره متنی — `design-system/typography-usage.json` (IranYekanX) |
| 10 | سیستم رنگ‌بندی | VERIFIED | ۷۳۵ رنگ — `design-system/colors-css-usage.json` |
| 11 | تصاویر و منابع گرافیکی | VERIFIED | ۸۸ asset با SHA-256 — `assets/asset-manifest.json` |
| 12 | بررسی کارت محصولات | VERIFIED | ۷ نوع × (دسکتاپ+موبایل) — `components/product-cards/` |
| 13 | بنرها و اسلایدرها | VERIFIED | ۱۷ اسلایدر با params — `behavior/sliders.json` |
| 14 | هدر و فوتر | VERIFIED | `components/header/` + `components/footer/footer-analysis.json` |
| 15 | نسخه موبایل | VERIFIED | `measurements/mobile/` (۶ Viewport) + `components/header/mobile-*` |
| 16 | نسخه تبلت | VERIFIED | `measurements/tablet/` (۲ Viewport) |
| 17 | نسخه دسکتاپ | VERIFIED | `measurements/desktop/` (۵ Viewport) |
| 18 | Breakpointهای واقعی | VERIFIED | اسکن ۳۰ عرض — `measurements/breakpoint-analysis.json` (۷۶۸px) |
| 19 | رفتارهای تعاملی مجاز | PARTIALLY VERIFIED | sticky/hover/dropdown/mobile-menu/آرشیو — `behavior/` + `screenshots/components/desktop-product-card-hover.png`؛ مقایسه state server-side انجام نشد (ممنوع طبق دستور) |
| 20 | اسکرین‌شات‌های مرجع | PARTIALLY VERIFIED | ۴۹ اسکرین‌شات — `screenshots/screenshot-manifest.json`؛ `desktop-story-item.png` Timeout شد |
| 21 | Snapshot داده عمومی | VERIFIED | `data/homepage-snapshot.json` (۳۰ محصول، ۱۰ دسته، ۶ بنر، ۱۲ برند، ۲۸ استوری، ۹ مقاله) + نسخه موبایل |
| 22 | وابستگی‌های خارجی | VERIFIED | همه منابع same-domain — `data/network-manifest.json` (۱۵۲ درخواست) |
| 23 | ثبت محدودیت‌ها | VERIFIED | `LIMITATIONS.md` |
| 24 | Implementation Handoff | VERIFIED | `IMPLEMENTATION_HANDOFF.md` |
| 25 | اسکریپت‌های استخراج قابل اجرا | VERIFIED | ۱۲ اسکریپت — `scripts/` (+ دستور اجرا در README) |
| 26 | عدم وجود اطلاعات حساس | VERIFIED | فقط URLهای عمومی؛ کوکی‌های احراز هویت ذخیره نشده‌اند (manifestهای CSS/asset فاقد کوکی) |
| 27 | Public API / AJAX | NOT APPLICABLE | هیچ endpoint عمومی fetch/XHR — `data/api-endpoints.json` (count 0) |
| 28 | عملیات Read-only | VERIFIED | فقط GET/بارگذاری/اسکرول/hover؛ بدون فرم/سفارش/تغییر state |

## جمع‌بندی

- VERIFIED: ۲۰ مورد · PARTIALLY VERIFIED: ۵ مورد · UNAVAILABLE: ۱ (داده Backend) · NOT APPLICABLE: ۱
- هیچ موردی با وضعیت VERIFIED بدون فایل شواهد نیست.
