# TECH_STACK_DECISION — انتخاب تکنولوژی پروژه بازسازی

**تاریخ:** 2026-11-30 · **اصل:** Preserve the Design. Improve the Engineering. Never Redesign the Reference.

## ۱. خلاصه انتخاب

| لایه | انتخاب | جایگزین ردشده | دلیل کلیدی |
|---|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript 5** — موجود در Workspace | Vue 3 + Vite (تکنولوژی مرجع) | پروژه Workspace از قبل Next.js است؛ حذف و بازنویسی ممنوع (MASTER PROMPT §07)؛ SSR برای SEO فروشگاهی |
| Styling | **Tailwind CSS 4** + CSS ماژولار token-based در `globals.css` | Bootstrap 5 RTL | خروجی بصری نباید از کلاس‌های Bootstrap تقلید کند؛ Breakpointهای واقعی خودمان تعریف می‌شوند؛ Preflight با حساسیت مدیریت می‌شود (§۴) |
| Slider | **Swiper 11** (کتابخانه واقعی، نه تقریب) | Embla / کاروسل دستی | MASTER PROMPT §10: «از جایگزینی Swiper با کاروسل تقریبی خودداری کن»؛ پارامترهای ۱۷ instance مستقیماً به Swiper 11 map می‌شوند |
| Icons | **RemixIcon** (فایل فونت استخراج‌شده) | Lucide / shadcn icons | MASTER PROMPT §07: «آیکون‌های اصلی حفظ شوند»؛ کلاس‌های `ri-*` عیناً استفاده می‌شوند |
| Font | **IRANYekanX** (woff2+woff استخراج‌شده، وزن‌های 300/400/500/700/900) | Vazirmatn یا فونت مشابه | MASTER PROMPT §07: «هیچ فونتی جایگزین فونت اصلی نشود» — مجوز باید از کارفرما تأیید شود (RISK-06) |
| State | React hooks (local) + `useReducer` در صورت نیاز؛ Zustand فقط برای Theme اگر لازم شد | Redux | تعاملات کم و local است (INTERACTION_ARCHITECTURE.md) |
| Data | JSON Snapshot + Data Provider Layer (Adapter-ready) | Prisma DB در فاز ۱ | MASTER PROMPT §16: Backend واقعی/DB/قیمت فرضی ممنوع |
| Testing | Visual Regression: Playwright screenshot + pixel-diff script (اختیاری pixelmatch) | Percy/Chromatic (سرویس ابری) | Sandbox محدود؛ مقایسه با ۴۹ اسکرین‌شات مرجع |

## ۲. هم‌راستایی با شواهد مرجع

1. **Swiper 11 vs Swiper مرجع:** رفتارهای ثبت‌شده (`loop`، `autoplay` با `disableOnInteraction:false`، `speed:300`، `freeMode:true`، `effect:fade` هیرو، breakpoints با slidesPerView اعشاری `9.5`) همه در Swiper 11 پشتیبانی می‌شوند. `slidesPerView:"auto"` استوری‌ها هم پشتیبانی می‌شود.
2. **RTL:** مرجع `html dir="ltr"` دارد اما جهت با CSS per-component (Bootstrap RTL) اعمال شده. تصمیم: `<html lang="fa" dir="rtl">` + بازبینی رفتار با `behavior/rtl-analysis.json` (قیمت چپ‌چین، اعداد لاتین، جداکننده کاما، `swiper-rtl`).
3. **Bootstrap کلاس‌ها:** کلاس‌های واقعی DOM مرجع (`d-md-none`, `col-lg-*`, `shadow-1`, `el-center`) به‌صورت CSS کلاس خودمان با همان مقادیر computed تعریف می‌شوند؛ Bootstrap نصب نمی‌شود.
4. **شبکه فونت و آیکون:** فایل‌های `assets/fonts/` (۲۲ فایل) عیناً به `public/fonts/` کپی می‌شوند؛ `@font-face` مطابق `design-system/font-faces.json`.
5. **تصاویر:** ۸۸ asset استخراج‌شده به `public/assets/**` با همان ساختار پوشه کپی و مسیرها از `asset-manifest.json` map می‌شوند. بهینه‌سازی نباید کیفیت/Crop را تغییر دهد → بدون resize.

## ۳. عدم تغییر خروجی بصری از استایل‌های پیش‌فرض (MASTER PROMPT §07 الزامی)

| ریسک | کنترل |
|---|---|
| Tailwind Preflight (reset) فاصله‌ها را تغییر می‌دهد | Preflight فعال می‌ماند اما تمام مقادیر مؤثر (h1–h6 margins، img display، button reset) با توکن‌های استخراجی صریح override می‌شوند؛ baseline با اسکرین‌شات فولد اول مقایسه می‌شود |
| `box-sizing: border-box` Tailwind در برابر مرجع | مرجع نیز border-box است (Bootstrap) — سازگار |
| کلاس‌های shadcn/ui | برای بازسازی بصری استفاده **نمی‌شوند** (فقط در ابزارهای عمومی پروژه اگر لازم شد) — MASTER PROMPT: «کتابخانه‌های UI نباید ظاهر کامپوننت‌ها را تغییر دهند» |
| خط پایه فونت/letter-spacing | `lts-05` (−0.5px)، `lts-1`، `lts-2` به‌صورت utility بازتعریف می‌شوند |
| `swiper-bundle.css` | نسخه 11 همان ساختار کلاس را دارد؛ سکشن‌های CSS سفارشی مرجع (story ring، amazing timer و…) جداگانه بازنویسی می‌شوند |

## ۴. معماری آینده‌نگر (Backend Readiness)

- لایه `src/data/`: `snapshots/*.json` → `provider.ts` → `models.ts` (TypeScript types) → components. تعویض منبع داده به Backend واقعی فقط با تغییر `provider.ts`.
- بدون ایجاد API ساختگی، DB، Auth، Cart، پرداخت (MASTER PROMPT §16 ممنوع).
- ساختار پوشه کامل در `IMPLEMENTATION_BLUEPRINT.md` §Stage A.

## ۵. اثبات قابلیت Pixel-Perfect

- Next.js هیچ استایل اجباری‌ای روی HTML خروجی تحمیل نمی‌کند؛ کامپوننت‌های سروری HTML همان ترتیب DOM مرجع را می‌سازند.
- Tailwind فقط utility؛ کلاس‌های هندسی دقیق (px، fractional مثل `165.2px`) با arbitrary values `[width:165.2px]` قابل تولیدند.
- Swiper 11 در client components با همان params (زیر ۱۷ کانفیگ در `configuration/slider-configurations.json`).
- مقایسه نهایی با ۱۳ Viewport + ۴۹ اسکرین‌شات (TESTING_STRATEGY.md).

**وضعیت: تصمیم نهایی و مستند — READY.**
