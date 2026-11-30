# VIMASHOP — گزارش شناسایی تکنولوژی (Phase 01)

**منبع بررسی:** https://car.vimascript.ir/ — فقط منابع عمومی و رفتار واقعی مرورگر.

## نتیجه کلی

| مورد | نتیجه | اطمینان |
|---|---|---|
| Backend / CMS | **Laravel** (نه WordPress) | بالا — شواهد مستقیم |
| Front-End Framework | **Vue 3** (SFC + Composition) | بالا |
| Build Tool | **Vite** | بالا |
| CSS Framework | **Bootstrap 5 RTL** (کلاس‌های d-md-*/col-lg-*/row) | بالا |
| Slider Library | **Swiper (bundle)** | بالا |
| Icon Library | **RemixIcon** (font: remixicon-*.woff2) | بالا |
| Font اصلی | **IRANYekanX** (۵ وزن: Light/Regular/Medium/Bold/ExtraBold) | بالا |
| Font ثانویه | AdobeClean (۶ وزن — احتمالاً برای اعداد لاتین/قیمت) | بالا |
| Notification | **Toastify** (useToastify-*.css) | متوسط |
| Scrollbar | **SimpleBar** | متوسط |
| Date Picker | **JalaliDatePicker** (jalalidatepicker-*.css) | متوسط |
| jQuery | حاضر (`window.jQuery`) | بالا |
| Theme Engine | قالب اختصاصی داخلی (نه قالب آماده شناخته‌شده) | متوسط |
| Page Builder | یافت نشد | — |
| WordPress / WooCommerce | **ندارد** — صفر مدرک wp-content یا body.woocommerce | قطعی |

## شواهد (Evidence)

1. **Laravel:** نام کوکی سشن `froshgah_ayntrnty_oymashap_session` با الگوی رمزنگاری Laravel (`eyJpdiI6...` base64 JSON با mac tag) + هدر `XSRF-TOKEN`. فایل: `data/network-manifest.json`
2. **Vue 3:** attribute های scoped `data-v-*` در DOM + کلاس `data-v-app` روی `#app`. فایل: `source/rendered-dom.html`
3. **Vite:** الگوی نام‌گذاری assetها `/build/assets/<name>-<hash>.{js,css}` (مثل `app-s80pBTGg.js`). فایل: `data/network-manifest.json`
4. **Bootstrap 5 RTL:** کلاس‌های utility در DOM: `d-md-none`, `d-block`, `col-lg-4`, `row align-items-center`, `justify-content-between`, `shadow-1` (سفارشی). فایل: `source/rendered-dom.html`
5. **Swiper:** `window.Swiper` با instanceها روی `.swiper-*` — ۱۷ اسلایدر با پارامترهای کامل (autoplay/spaceBetween/slidesPerView). فایل: `behavior/sliders.json`
6. **RemixIcon:** کلاس‌های `ri-menu-4-line`, `ri-user-6-fill`, `ri-moon-line` و فونت `remixicon-DUK49BtM.woff2`. فایل: `assets/fonts/font-manifest.json`
7. **IRANYekanX:** font-faceهای `IRANYekanX-Light/Regular/Medium/Bold/ExtraBold` در `app-BMvuqEMP.css`. فایل: `design-system/font-faces.json`

## معماری داده (Phase 15)

- **هیچ endpoint عمومی fetch/XHR** در بارگذاری صفحه اصلی مشاهده نشد (`data/api-endpoints.json` — count: 0). داده محصولات **Server-Side** در HTML اولیه است و Vue فقط Hydrate/تعامل را مدیریت می‌کند.
- محتوا **Static در هر بارگذاری** رندر می‌شود؛ انتخاب محصولات/قیمت‌ها از Backend است و از منابع عمومی قابل شناسایی نیست → وضعیت `UNAVAILABLE`.
- چالش کوکی جاوااسکریپتی `_dgjsc` روی ورودی HTTP فعال است (جزئیات در LIMITATIONS.md).

## اسکریپت‌های عمومی بارگذاری‌شده

فهرست کامل در `data/network-manifest.json` (۳۳ درخواست script). مهم‌ترین‌ها:

- `build/assets/app-s80pBTGg.js` — bundle اصلی Vue
- `build/assets/Index-Begzbs2t.js` — entry صفحه
- `build/assets/Stories.vue_...js` — کامپوننت استوری‌ها
- chunkهای لِیزی کامپوننت‌ها (ProductList8، BrandList3، FooterType4 و…)

## فایل‌های CSS (به ترتیب بارگذاری واقعی)

1. `app-D-EwCfbR.css` (484KB) — استایل اصلی (Bootstrap + متغیرها + کامپوننت‌ها)
2. `MainLayout-CBLEixBb.css` (2KB)
3. `jalalidatepicker-CnkDDczl.css` (7KB)
4. `swiper-bundle-DrFcrWHL.css` (17.7KB)
5. `app-BMvuqEMP.css` (624KB) — استایل بزرگ دوم (احتمالاً chunk سکشن‌ها)
6. `simplebar-CLu9E2VE.css` (3KB)
7. `useToastify-Dbbx3F5k.css` (1.1KB)
8. `ProductList8-BQMpddH2.css` (5.7KB)
9. `BrandList3-DmjvSObd.css` (5.2KB)
10. `FooterType4-DvISOQud.css` (10.9KB)

تمام فایل‌ها در `source/stylesheets/` ذخیره شده‌اند.
