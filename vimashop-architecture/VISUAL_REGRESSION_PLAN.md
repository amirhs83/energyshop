# VISUAL_REGRESSION_PLAN — معماری تست رگرسیون بصری

## ۱. Reference Dataset (۴۹ اسکرین‌شات)

| پوشه | تعداد | محتوا | DPR |
|---|---:|---|---|
| desktop | 5 | fullpage 1920/1440/1366/1280/1024 | 1 |
| tablet | 2 | fullpage 768/834 | 2 |
| mobile | 6 | fullpage 440/430/414/390/375/360 | 3 (414: 2) |
| first-fold | 13 | فولد اول همه Viewportها | مطابق fullpage |
| components | 16 | هدر کامل/صفحه‌header/فوتر/بنر بالا/کارت‌های amazing/smart/related/column/sm-list/hero/categories/brands/blog/floating/hover/discounted | 1 |
| interactions | 7 | منوی موبایل باز در 6 عرض + تبلت | 2–3 |

- مفقود: `desktop-story-item.png` (Timeout) — مقایسه استوری از fullpage.
- شناسه‌گذاری: `screenshots/screenshot-manifest.json` (file/viewport/dpr/kind/scrollPosition/note/capturedAt).

## ۲. مقایسه‌های الزامی

| مقایسه | Viewportها | مرجع |
|---|---|---|
| Full Homepage | هر ۱۳ | desktop/tablet/mobile fullpage |
| First Fold | هر ۱۳ | first-fold |
| Desktop Header | 1920 + 1280 | desktop-header-full/page-header |
| Mobile Header | 390 | mobile fullpage + interactions-open |
| Mobile Menu باز | ۳۹۰ (+ بقیه در صورت نیاز) | interactions/mobile-390x844-navigation-open.png |
| Stories | 1920 + 390 | fullpage crop |
| Hero Slider | 1920 | desktop-hero-slider.png + first-fold |
| Banners | 1920 + 390 | fullpage crop + desktop-top-banner.png |
| ۷ کارت محصول | 1920 + 390 | components/*.png |
| سکشن‌های محصول | 1920 | fullpage crop |
| Categories/Blog/Brands | 1920 | components/*.png |
| Footer | 1920 + 390 | desktop-footer.png + fullpage |
| Floating Support | 1920 + 390 | desktop-floating-support.png |
| Bottom Navigation | 390 | mobile fullpage crop |

## ۳. آستانه‌های پذیرش (Proposed Acceptance Thresholds)

| معیار | آستانه |
|---|---|
| هندسه عناصر ثابت اصلی (کانتینر/هدر/فوتر/شناورها) | **حداکثر 1 CSS px** |
| هندسه عناصر فرعی (کارت‌ها/متن‌ها) | **حداکثر 2 CSS px** |
| رنگ‌های ثابت | دقیق |
| Font family / weight / size | دقیق |
| تعداد ستون‌ها | دقیق |
| تعداد اسلایدها | دقیق |
| ترتیب سکشن‌ها | دقیق |
| Visibility | دقیق |
| تصاویر | منبع اصلی یکسان (مجاز) |
| اسکرول افقی ناخواسته | **صفر** |

- Pixel-diff Overall: اطلاع‌رسانی، نه معیار قبولی — معیار = آستانه‌های هندسی/ترتیب/تعداد بالا.
- تفاوت‌های anti-aliasing، DPR scaling، محتوای پویا (تایمر/اسلاید فعال) جدا می‌شوند؛ mask فقط برای پویاها و با ثبت.

## ۴. معماری اجرا (Stage I)

```text
scripts/visual-regression/
├── capture.mjs        ← Playwright؛ same viewports/dpr/scroll
├── compare.mjs        ← pixelmatch + گزارش اختلاف per-region
├── geometry.mjs       ← boundingBox audit vs extraction measurements
└── report.json        ← per-comparison PASS/FAIL + diff coordinates
```

- خروجی مقایسه: Reference Screenshot / Implementation Screenshot / Pixel Diff Map / Geometry / Typography / Asset / Responsive / Interaction — جدول VALIDATION_REPORT.
- Preconditions یکسان‌سازی (browser/viewport/DPR/fonts/images/scroll/slider/timer): TESTING_STRATEGY §۲.
- دستور اجرا پس از پیاده‌سازی؛ خود اسکریپت‌ها در Stage I نوشته می‌شوند (این فاز فقط معماری است).
