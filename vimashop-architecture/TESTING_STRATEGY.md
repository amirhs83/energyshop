# TESTING_STRATEGY — استراتژی تست

**مبنا:** ۴۹ اسکرین‌شات مرجع + ۱۳ Viewport اندازه‌گیری + ۱۷ اسلایدر + ۸ تعامل. بدون نوشتن کد تست در این مرحله (فقط معماری).

## ۱. لایه‌های تست (برای Stage G–J)

| لایه | ابزار | محدوده | معیار |
|---|---|---|---|
| Visual Regression | Playwright screenshot + pixel-diff (pixelmatch) | ۱۳ Viewport × (fullpage + first-fold) + ۱۶ component snapshot + ۷ interaction | آستانه‌های VISUAL_REGRESSION_PLAN |
| Geometry Audit | Playwright evaluate (boundingBox) | hederRoot/کارت‌ها/کانتینر/فوتر/شناورها | ±1px ثابت‌ها، ±2px فرعی‌ها |
| Interaction | Playwright click/hover/scroll | I01–I08 | رفتار ثبت‌شده |
| Data Integrity | اسکریپت validate (node) | counts + schema + asset coverage | دقیق |
| Console/Runtime | Playwright | خطای کنسول، hydration error | صفر |
| Overflow | Playwright ۳۰ عرض | scrollWidth ≤ innerWidth | صفر |

## ۲. شرایط یکسان‌سازی مقایسه (Preconditions)

- Browser: Chromium (Playwright 1.57+ مطابق ENVIRONMENT.json)
- Viewport + DPR مطابق screenshot-manifest (دسکتاپ DPR1، تبلت DPR2، موبایل DPR3/2)
- Font loaded: `document.fonts.ready`
- Image loaded: همه lazy فولد مقایسه‌شده
- Scroll position: مطابق kind (fullpage=0 بعد capture full؛ component=element scrollIntoView)
- Slider state: freeze در slide 0 (autoplay مسدود با `swiper.autoplay.stop()` یا clock pause)
- Timer state: mask (بخش پویا)

## ۳. بخش‌های پویا (Mask مجاز — مستند)

1. تایمر کمپین/flash/amazing (اعداد شمارش)
2. اسلایدهای فعال در زمان مقایسه (freeze الزام)
3. رندر تصادفی مقالات (S15 از snapshot ثابت ما — در بازسازی ثابت است؛ در مرجع متغیر)
4. قیمت‌ها در مرجع ممکن است تغییر کنند — مقایسه فقط با snapshot خودِ بازسازی + مرجع 2026-11-30

## ۴. ماتریس‌های تست

- `testing/visual-test-matrix.json` — ۳۵ ست مقایسه (۱۳ fullpage + ۱۳ first-fold + ۹ key-component)
- `testing/responsive-test-matrix.json` — ۱۳ Viewport × ۹ بعد (container/cols/card dims/typography/spacing/visibility/order/slider/overflow/interactions)
- `testing/interaction-test-matrix.json` — ۸ تعامل × گام‌ها × expected
- `testing/acceptance-criteria.json` — آستانه‌های پذیرش نهایی

## ۵. پروسه گزارش اختلاف

1. capture → 2. diff map → 3. تفکیک anti-aliasing/پویا از layout واقعی → 4. اصلاح کد → 5. recapture → 6. ثبت در VALIDATION_REPORT.
- Mask کردن اختلاف واقعی ممنوع (MASTER PROMPT §26).
- هدف: حفظ دقیق اجزا، نه درصد شباهت بالای صوری.
