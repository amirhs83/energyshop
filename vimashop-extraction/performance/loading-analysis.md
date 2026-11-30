# تحلیل بارگذاری (Loading Behavior) — Phase 17

**شرایط اندازه‌گیری:** Chromium یکسان، viewport 1920×1080، DPR=1، UA دسکتاپ، context تازه، شبکه sandbox. اعداد نسبی‌اند (LIMITATIONS §7).

## الگوی بارگذاری واقعی

1. **درخواست اول:** پاسخ ۸۹۷ بایتی با اسکریپت ست کوکی `_dgjsc` → reload خودکار (~۱ ثانیه)
2. **درخواست دوم:** HTML واقعی ۵۳,۷۰۴ بایت
3. CSSها: ۱۰ فایل (همه render-blocking در head)
4. JS: bundle اصلی Vue + entry + chunkهای لِیزی کامپوننت‌ها (Stories/ProductList8/BrandList3/FooterType4…)
5. فونت‌ها: IRANYekanX (۵ وزن) + RemixIcon — پس از CSS
6. تصاویر: ۹۵ درخواست — اکثراً `loading="lazy"` (در scan: lazy عمدتاً، تصاویر fold اول eager)

## اعداد ثبت‌شده

| متریک | مقدار |
|---|---|
| TTFB | ۴,۱۶۶٫۹ ms (شامل چالش کوکی) |
| منابع کل | ۱۲۵ درخواست در run اندازه‌گیری |
| CLS | ۰٫۲۷۴۹ (بالا — ناشی از reload چالش + lazy mount) |
| فایل کامل | `performance/performance-report.json` |

## اولویت رندر

- **ابتدا:** بنر کمپین، هدر، استوری‌ها، هیرو-اسلایدر (همه SSR در HTML)
- **بعداً (lazy):** تصاویر کارت‌ها هنگام اسکرول، chunkهای کامپوننت سکشن‌های پایین صفحه
- Skeleton loading مشاهده نشد؛ placeholder تصویری استفاده نشده است.

## نکات برای بازسازی

- بارگذاری فونت با font-display پیش‌فرض؛ برای نسخه بازسازی `font-display: swap` مستند در font-faces است (`design-system/font-faces.json`)
- تصاویر webp با ابعاد natural 600×600 یا 800×800 و rendered 130–۱۸۰px → تصاویر ۴–۶ برابر بزرگ‌تر از نمایش
