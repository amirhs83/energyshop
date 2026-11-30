# NEXT_PHASE_HANDOFF — انتقال به مرحله ۴ (Visual Regression عمیق)

## ۱. ساختار نهایی پروژه

```text
src/
├── app/
│   ├── layout.tsx          ← html lang=fa dir=rtl, body#light, metadata noindex
│   ├── page.tsx            ← shell دقیق: #app > .page-wrapper > [.header-two, .page-content(h1+17 section), footer container, floating]
│   └── globals.css         ← tailwind(بدون preflight) + ۷ vendor css به ترتیب manifest + base overrides
├── components/
│   ├── header/   CampaignBanner, SiteHeader, DesktopHeader, MobileHeader, SearchBox(client)
│   ├── common/   SwiperSlider(client), CountdownTimer(client), PriceBlock
│   ├── products/ amazing/AmazingProductCard · smart/SmartProductTile · related/RelatedProductCard
│   │             single-slider/SingleProductCard · small-list/SmProductList · column/ColumnProductCard
│   ├── footer/   SiteFooter
│   └── floating/ FloatingSupportButton(client), MobileBottomNavigation
├── sections/homepage/  StoriesCarousel, HeroSection, DoubleBannerSection, AmazingOffersSection,
│                        CategoryCarousel, RelatedProductsGrid, SingleBannerSection, SmartProductsSection,
│                        TimedOffersSection, ColumnProductsSection, SingleProductCarousel,
│                        BlogArticlesCarousel, BrandsCarousel
├── config/sliders.ts   ← ۱۳ config تایپ‌دار از slider-configurations.json
├── data/               homepage.ts (provider) + reference-data.json (snapshot استخراجی)
├── types/models.ts     ← قراردادهای تایپ (Product/Category/Brand/…)
└── styles/vendor/      bootstrap-bundle, app-main, swiper-bundle, footer-type4,
                         product-list8, brand-list3, main-layout  (CSS استخراجی مرجع)
public/assets/** (۸۸ asset مرجع) · public/fonts/** (۲۲ فایل) · public/img/temp/**
scripts/ extract-data.ts (تولید reference-data.json) · capture-fullpage.sh · fetch-asset.sh
```

## ۲. تکنولوژی‌ها

Next.js 16 (App Router) · React 19 · TypeScript 5 strict · CSS استخراجی مرجع (Bootstrap 5 cascade) + Tailwind 4 (فقط theme/utilities، بدون preflight) · Swiper 11.2.10 · RemixIcon 4.9.1 (فونت محلی) · IRANYekanX (woff2/woff محلی، ۵ وزن) · cheerio (فقط ابزار استخراج).

## ۳. دستورات

- Dev: `bun run dev` → http://localhost:3000 (HTTP 200)
- Type check: `bunx tsc --noEmit` → PASSED
- Lint: `bun run lint` → PASSED
- Production: `bun run build` (در محیط مجاز)
- استخراج مجدد داده: `bun run scripts/extract-data.ts`
- اسکرین‌شات fullpage: `bash scripts/capture-fullpage.sh 1920x1080 out.png`

## ۴. وضعیت کامل (خلاصه)

- ۱۷/۱۷ سکشن IMPLEMENTED+VALIDATED (y/height با Δ≤0.5px)
- ۷/۷ کارت محصول با هندسه 0px اختلاف
- ۱۳ اسلایدر + ۲ اسلایدر مخفی جستجو WORKING؛ SLD-03 (مودال استوری) SKIPPED مستند
- هدر دسکتاپ/موبایل/فوتر/شناور/ناوبری پایین IMPLEMENTED+VALIDATED
- ۱۳ viewport بدون overflow؛ ارتفاع کل ±38px نهایی
- کنسول: صفر خطا، صفر hydration error

## ۵. نتایج Visual Regression اولیه

- مقایسه هندسه زنده عنصر‌به‌عنصر: 24/24 دقیق — `VISUAL_VALIDATION.md`
- مقایسه position/height ۱۷ سکشن با section-map: Δ≤0.5px
- اسکرین‌شات‌ها: `vimashop-implementation/screenshots/{desktop,mobile,tablet,first-fold,interactions}/`
- Pixel-diff کامل: NOT RUN → اولویت فاز ۴ (ISS-05)

## ۶. اولویت اصلاح در مرحله ۴

1. **Pixel-diff map** با ۴۹ baseline مرجع (tools: pixelmatch/odiff) — crop per-section
2. **تبلت دقیق:** بررسی +38px ارتفاع (padding رژیم 27.2px) سکشن‌به‌سکشن
3. **فونت subpixel:** بررسی رندر وزن‌های 300/900 در تیترها vs مرجع
4. **اسلایدرهای ثابت برای تست:** query param `?static=1` برای توقف autoplay هنگام مقایسه
5. **دانلود مجدد asset rate-limited** (ISS-04) پس از فک چالش
6. **hover states screenshot-based** (کارت‌ها، منو) با CSS :hover واقعی

## ۷. نکات فنی مهم برای فاز ۴

- CSS مرجع vendor است؛ برای هر اصلاح بصری ابتدا rule مربوطه را در `src/styles/vendor/app-main.css` پیدا کنید — نه Tailwind.
- Wrapperهای shell (`#app`, `.page-wrapper`, `.page-content`, `.header-two`) برای cascade حیاتی‌اند — حذفشان انطباق 14px-base و هدر را می‌شکند.
- قیمت‌ها با `ss01` فارسی رندر می‌شوند (رفتار مرجع) — مقایسه پیکسلی باید با همان فونت انجام شود.
- `document.fonts.ready` قبل از هر اسکرین‌شات (در capture-fullpage.sh لحاظ شده).
- Autoplay می‌تواند مقایسه را جابجا کند؛ برای baseline ثابت autoplay را موقتاً غیرفعال کنید.
- داده‌ها از `src/data/reference-data.json` می‌آیند؛ تولید مجدد با `bun run scripts/extract-data.ts` (dom-sections read-only).
