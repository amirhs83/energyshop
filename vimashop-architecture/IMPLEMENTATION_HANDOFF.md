# IMPLEMENTATION_HANDOFF — سند انتقال به ایجنت مرحله سوم

**مرجع اصلی اجرا.** هر بخش: اطلاعات عملیاتی + ارجاع به شواهد. فایل‌های عمقی: `vimashop-architecture/*.md` + `vimashop-extraction/*`.

## ۱. تکنولوژی نهایی

Next.js 16 (App Router) + TypeScript 5 + Tailwind CSS 4 (tokens) + **Swiper 11** + **RemixIcon** (فایل فونت) + **IRANYekanX** (woff2/woff محلی). شادcn/UI برای این بازسازی استفاده نمی‌شود. دلایل کامل: `TECH_STACK_DECISION.md`.

## ۲. معماری پروژه و ساختار پوشه

```text
src/
├── app/layout.tsx (html lang=fa dir=rtl, body.light, fonts, tokens)  + app/page.tsx (Homepage)
├── components/
│   ├── common/ (SwiperSlider, CountdownTimer, PriceBlock, DiscountBadge, SectionHeader)
│   ├── header/ (CampaignBanner, DesktopHeader, MobileHeader, MobileMenuDropdown)
│   ├── products/{amazing,smart,related,single,story,small-list,column}/
│   ├── footer/ (SiteFooter)
│   └── floating/ (FloatingSupportButton, MobileBottomNavigation)
├── sections/homepage/ (StoriesCarousel, HeroSlider, FlashOffersBox, DoubleBannerSection,
│    AmazingOffersSection, CategoryCarousel, RelatedProductsGrid, SingleBannerSection,
│    SmartProductsSection, TimedOffersSection, ColumnProductsSection, SingleProductCarousel,
│    BlogArticlesCarousel, BrandsCarousel)
├── data/ (snapshots/, providers/homepage-provider.ts, schemas/)
├── styles/ (global/, tokens/)
└── config/sliders/ → configuration/slider-configurations.json منبع
public/assets/** + public/fonts/**
```

پوشه‌ها بر اساس HOMEPAGE_ARCHITECTURE/COMPONENT_ARCHITECTURE؛ فهرست کامل نقش پوشه‌ها در MASTER PROMPT §21 اعمال شد.

## ۳. ترتیب کامل صفحه اصلی (عیناً)

H01 بنر کمپین (66.7 @1920) → H02 هدر (121) → S00 استوری‌ها (125.5) → S01 هیرو+پیشنهادات (301.7) → S02 دو بنر (232.8) → S03 شگفت‌انگیز۱ (358) → S04 دسته‌ها (201.1) → S05 گرید۱ (386.5) → S06 بنر تک (98.7) → S07 هوشمند (549.7) → S08 لحظه‌ای تایمردار (287.1) → S09 ستون‌ها۱ (464) → S10 شگفت‌انگیز۲ (358) → S11 تک‌محصولی (451) → S12 ستون‌ها۲ (464) → S13 شگفت‌انگیز۳ (358) → S14 گرید۲ (386.5) → S15 وبلاگ (283.5) → S16 برندها (222) → فوتر (529.8) + شناورها. جدول کامل با y/h: `component-contracts/section-map.json`.

## ۴. فهرست کامپوننت‌ها

C01–C20 با مسیر دقیق: `component-contracts/component-map.json`. نمونه قرارداد کامل: C09 در COMPONENT_ARCHITECTURE §۲.

## ۵. قوانین دقیق Layout

- کانتینر: max 1450 + padding 12 (≤767 و ≥1600) / **27.2px در 768–1440**؛ margin auto (235 @1920). فوتر inner 1426.
- ۴ full-bleed: S03/S10/S13/S15 (wrapper بدون margin؛ محتوا داخل container).
- فاصله‌ها: margin سکشن 25 پایه (20/20 و 20/35 برای S07/S15/S08/S16) — جدول section-map.
- Body: `rgb(242,245,252)`، 16/24 IRANYekanX، `dir=rtl`.
- بدون sticky؛ بدون drawer؛ bottom-nav فقط ≤767.

## ۶. Design Tokens / تایپوگرافی / رنگ

- توکن‌ها: `configuration/design-tokens.json` (رنگ/تایپو/فاصله/radius/shadow/z/انیمیشن).
- کلیدی: primary `rgb(0,96,255)`؛ secondary نارنجی `rgb(248,162,3)`؛ more-link `#3ecaf6`؛ red `#fa4248`؛ shadow-1 `0 3px 5px rgba(0,0,0,.03)`.
- تایپو: 14px پایه UI (749 نود)؛ کارت ساده 13/500/21.6 maxH46؛ amazing 14/400/24؛ دکمه 14/700؛ lts-05 = −0.5px.
- قیمت: لاتین + کاما، چپ‌چین، svg تومان، «استعلام موجودی» بدون قیمت.

## ۷. معماری کارت محصولات

۷ واریانت مستقل (V1–V7) با ابعاد دو regime (@1280/@1920 + @390): `component-contracts/product-card-variants.json`. ادغام ممنوع.

## ۸. تنظیمات تمام اسلایدرها

۱۷ کانفیگ با breakpoints دقیق: `configuration/slider-configurations.json`. globals: speed 300، freeMode، autoplay disableOnInteraction:false، بدون navigation، pagination فقط هیرو.

## ۹. معماری هدر / فوتر / موبایل

- `HEADER_ARCHITECTURE.md` — هر دو هدر + dropdown + bottom-nav + شناور.
- فوتر: ۵ ستون (3/2/2/2/3) + خبرنامه (`email_or_phone` / «ایمیل یا شماره همراه» / «عضویت») + ۳ مجوز + ۴ social + copyright واقعی.

## ۱۰. Breakpointها

Bootstrap 576/768/992/1200/1400 + سوییچ 768 + cap 1600 + swiper bp ها: `configuration/breakpoints.json`.

## ۱۱. قراردادهای داده

`data-contracts/*.json` + DATA_ARCHITECTURE. counts اجباری: 30/10/6/12/14/9/15/17/20.

## ۱۲. مدیریت منابع گرافیکی

88 asset → `public/assets/**` با `traceability/asset-map.json`؛ فونت‌ها → `public/fonts/`؛ بدون resize/crop؛ lazy مطابق مرجع.

## ۱۳. مدیریت تعاملات

I01–I08: `testing/interaction-test-matrix.json` + INTERACTION_ARCHITECTURE.

## ۱۴. معماری تست و معیارهای پذیرش

`testing/acceptance-criteria.json` (±1px ثابت‌ها، ±2px فرعی‌ها، دقیق: رنگ/فونت/ستون/اسلاید/ترتیب/visibility، صفر: overflow/console) + `testing/visual-test-matrix.json` (۲۱ ست مقایسه).

## ۱۵. ترتیب دقیق پیاده‌سازی

Stage A→J با ورودی/پذیرش هر گام: `IMPLEMENTATION_BLUEPRINT.md`.

## ۱۶. محدودیت‌ها و ریسک‌ها

`LIMITATIONS.md` + `RISK_REGISTER.md` (۱۴ ریسک؛ RISK-06 مجوز فونت = نیازمند کارفرما برای انتشار).

## ۱۷. مسیر فایل‌های مرجع

```text
vimashop-extraction/                 ← همه شواهد (read-only)
vimashop-extraction/data/            ← snapshot و categories/banners
vimashop-extraction/behavior/        ← sliders + nav + rtl + sticky
vimashop-extraction/design-system/   ← tokens
vimashop-extraction/measurements/    ← ۱۳ viewport
vimashop-extraction/assets/          ← 88 asset + 22 font
vimashop-extraction/screenshots/     ← 49 مرجع
vimashop-architecture/               ← این معماری
```

## ۱۸. موارد نیازمند تصمیم کارفرما

1. مجوز IRANYekanX و تصاویر/لوگوها (انتشار)
2. متن واقعی About فوتر (فعلاً «لورم ایپسوم» مرجع حفظ می‌شود)
3. دامنه/canonical نهایی و OG metadata
4. فعال‌سازی Structured Data محصول
5. تلفن نهایی (DOM: 0211234567 در برابر navigation.json: 02144245057 — رأی فعلی DOM)
6. Dark Mode کامل (پالت استخراج نشده)

## ۱۹. دستور شروع (Stage A گام اول)

```bash
# ۱) کپی assets و fonts طبق traceability/asset-map.json
# ۲) styles/global: fonts.css, tokens/global.css, base.css (مقادیر computed)
# ۳) layout.tsx: html lang=fa dir=rtl + body.light
# ۴) src/data: کپی snapshots + provider + validate
# ۵) Container + SwiperSlider infra
# سپس Stage B..J طبق IMPLEMENTATION_BLUEPRINT
```

**این سند بدون توصیه کلی نوشته شده؛ هر عدد فوق از فایل‌های استخراج واقعی می‌آید (traceability/evidence-map.json).**
