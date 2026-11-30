# PERFORMANCE_ARCHITECTURE — معماری کارایی

**اصل:** عملکرد بدون کاهش تطابق بصری؛ هیچ بهینه‌سازی حذف‌کننده محتوا (MASTER PROMPT §20). هیچ امتیاز فرضی Lighthouse/CWV اعلام نمی‌شود.

## ۱. شناخت بار مرجع

| شاخص مرجع (sandbox-dependent) | مقدار | یادداشت |
|---|---|---|
| TTFB | 4166.9ms | شامل چالش کوکی `_dgjsc` + reload — مخصوص هاست مرجع؛ بازسازی ندارد |
| FCP | 4892ms | sandbox |
| CLS | 0.2749 | challenge reload + lazy mount |
| درخواست‌ها | 152 (document2/css16/js33/img95/font6) | همه same-domain |
| تصاویر | 221 node، 205 lazy، 0 eager-attr | first-fold eager واقعی |
| CSS | ۱۰ فایل render-blocking در head | بازسازی: ۱ فایل (Next.js pipeline) |
| HTML | 53,704 bytes SSR | الگوی SSR حفظ |

## ۲. استراتژی Bundle

| مورد | تصمیم |
|---|---|
| JS | Next.js code splitting خودکار؛ کامپوننت‌های تعاملی ('use client') حداقلی: SwiperSlider، CountdownTimer، MobileHeader dropdown |
| Swiper | یک import مشترک (core + Autoplay + Pagination + EffectFade + FreeMode) ≈ 40KB gzip؛ بدون درون‌گذاری جدا per-slider |
| CSS | Tailwind purge → فقط کلاس‌های استفاده‌شده؛ CSS سکشن‌ها در فایل‌های جدا import شده توسط کامپوننت |
| Font | preload IRANYekanX Regular+Bold woff2 + RemixIcon woff2؛ `font-display: swap` (مستند مرحله ۱)؛ مجموع ~300KB woff2 |
| AdobeClean | بارگذاری نمی‌شود (استفاده صفر) |

## ۳. استراتژی تصاویر

- فولد اول (بنر کمپین، لوگو، هیرو، استوری‌ها): eager + `fetchpriority="high"` برای هیرو.
- بقیه: `loading="lazy"` مطابق مرجع (205/221).
- بدون resize/reformat (کیفیت محفوظ)؛ webp اصلی.
- width/height صریح → هدف CLS < 0.1.
- بدون srcset جدید (مرجع تک‌سایز)؛ تصمیم آینده نیازمند بررسی مرجع.

## ۴. Critical Rendering Path

- HTML SSR کامل (الگوی مرجع) — داده از snapshot در build/server، نه client fetch.
- Swiper init پس از hydration؛ autoplay از اولین رندر client فعال.
- بدون skeleton (مرجع ندارد).

## ۵. Caching و Splitting

- استاتیک‌ها: immutable cache (hash filenames خودکار Next).
- Assetها: ~1.5MB کل تصاویر استخراجی — محدود؛ بدون CDN خارجی (مرجع هم same-domain).
- Route-level: صفحه اصلی server component؛ بدون dynamic API در فاز ۱.

## ۶. Layout Stability

- رزرو فضا برای: بنر کمپین (aspect-ratio)، کارت‌ها (ابعاد صریح)، تایمر (عرض ثابت خانه‌ها).
- Breakpointهای Swiper همان مرجع → بدون jump هنگام resize.

## ۷. ممنوع (تکرار دستور)

حذف اسلایدر/کاهش محصول/کاهش کیفیت/جایگزینی فونت/حذف انیمیشن واقعی/حذف کامپوننت/تغییر هندسه برای CLS.

## ۸. اندازه‌گیری در فاز اجرا

- Stage J: اندازه‌گیری واقعی FCP/LCP/CLS/TBT در همان ۱۳ Viewport با Playwright trace + مقایسه الگوی بارگذاری با `performance/performance-report.json` (نه اعداد مطلق).
- Console error: صفر.
- Horizontal scroll: صفر.
