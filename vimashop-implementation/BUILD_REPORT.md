# BUILD_REPORT — VimaShop Stage 3

**تاریخ:** 2026-11-30 | **محیط:** Bun 1.3.x + Next.js 16 (App Router, Turbopack dev) | **دامنه:** dev server localhost:3000

## نتایج دستورات واقعی اجرا شده

| دستور | وضعیت | خروجی |
|---|---|---|
| `bun add swiper@^11 remixicon@^4` | OK | swiper 11.2.10 + remixicon 4.9.1 نصب شد |
| `bunx tsc --noEmit` | **PASSED (exit 0)** | صفر خطا — صفر `@ts-ignore` اضافه شده |
| `bun run lint` (eslint .) | **PASSED** | صفر خطا، صفر هشدار |
| `bun run dev` | OK | HTTP 200 — compile موفق |
| صفحه اصلی (GET /) | **HTTP 200** | ~144KB SSR HTML؛ ۱۲۴ اسلاید سرور-رندر |
| Production Build | NOT RUN | طبق محیط سندباکس: `bun run build` مجاز نیست (فقط dev روی پورت 3000). مستند در KNOWN_LIMITATIONS |

## کنسول مرورگر (Agent Browser)

- Page errors: **0**
- Console errors: **0** (فقط لاگ‌های HMR/Next DevTools)
- Hydration mismatch: **0**
- Broken images: **0** (پس از اصلاح assetها؛ یک asset rate-limited با URL مرجع مطلق — KNOWN_LIMITATIONS)

## قوانین رعایت‌شده

- TypeScript Strict فعال باقی ماند (tsconfig `strict: true`).
- ESLint غیرفعال نشد.
- هیچ تست یا کامپوننتی برای قبولی حذف نشد.
- فقط از `@ts-ignore` استفاده‌نشده؛ خطاهای تایپ واقعی اصلاح شدند (CampaignBanner null-safety).

## خطاهای یافت و اصلاح‌شده در طول پیاده‌سازی

1. **CSS Scope ناقص:** قواعد `.header-two .page-header ...` به‌دلیل نبود wrapper اعمال نمی‌شد → ساخت `SiteHeader` با wrapper دقیق `header-two` (header 173→121px، search 58→50px).
2. **Vue scoped CSS:** سلکتورهای `[data-v-*]` در ۴ فایل chunk اعمال نمی‌شدند → حذف attribute selectorها (تبدیل مستندشده).
3. **line-height مطلق:** `line-height:24px` روی body عامل نسبی 1.5 مرجع را می‌شکست → اصلاح به `1.5` (باعث انطباق دقیق ارتفاع کارت‌ها شد).
4. **کمبود wrapperهای Shell:** `.page-wrapper` (fs14) + `.page-content` + `#app` اضافه شدند — انطباق ۲۴/۲۴ عنصر اندازه‌گیری‌شده با مرجع زنده.
5. **V3 rating تکراری:** rating در product-body حذف شد (مرجع فقط در footer دارد).
6. **V2 title لینک‌دار:** عنوان smart tile به متن ساده تبدیل شد (مطابق DOM مرجع).
7. **Assetهای HTML-corrupt:** ۸ فایل به‌دلیل چالش کوکی `_dgjsc` خراب دانلود شده بودند → دانلود مجدد با cookie-jar؛ ۱ فایل rate-limited شد (مستند).
