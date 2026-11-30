# IMPLEMENTATION_BLUEPRINT — نقشه اجرایی مرحله سوم (پیاده‌سازی)

**هدف:** ایجنت مرحله سوم با این نقشه + `IMPLEMENTATION_HANDOFF.md` + فایل‌های مرجع، بدون حدس پیاده‌سازی را آغاز کند. در این فاز پیاده‌سازی انجام نمی‌شود.

## Stage A — Project Foundation

| مورد | جزئیات | ورودی | تحویل | پذیرش |
|---|---|---|---|---|
| A1 Copy assets | assets→public (نقشه asset-map)؛ fonts→public/fonts | asset-manifest.json | فایل‌ها روی دیسک + SHA spot-check | 88/88 + 21 font |
| A2 Fonts/Tokens | @font-face (5 وزن IRANYekanX + RemixIcon)؛ tokens (رنگ/تایپو/فاصله/radius/shadow/z) | font-faces.json + DESIGN_SYSTEM | styles/global/*.css | computed match با key-elements |
| A3 RTL base | html lang=fa dir=rtl؛ body.light؛ base.css مقادیر واقعی (16/24، رنگ‌ها، lts-05…) | rtl-analysis + computed | layout.tsx + base.css | مقایسه body computed |
| A4 Containers | Container 1450/12/27.2 رفتار واقعی + full-bleed ×4 | containers.json | components/layout/Container.tsx | عرض در 320/768/1600/1920 |
| A5 Swiper infra | SwiperSlider client wrapper + bundle import | SLIDER_ARCHITECTURE | components/common/SwiperSlider.tsx | smoke test 1 instance |
| A6 Data layer | کپی snapshots + provider + models + validate script | DATA_ARCHITECTURE | src/data/** | validate: counts دقیق |
| A7 Preflight audit | مقایسه baseline با فولد اول مرجع | screenshot | گزارش | بدون شیفت هندسی |

**ریسک:** tailwind preflight شیفت‌ها → A7 gate اجباری.

## Stage B — Global Components

- B1 CampaignBanner (دو img) → B2 DesktopHeader (Logo/Search/UserActions/ArchiveBtn/Nav/Contact) → B3 MobileHeader (همبرگر/لوگو/آیکون‌ها/جستجو) → B4 MobileMenuDropdown (160×257.5 + items) → B5 MobileBottomNavigation (۵ آیتم + active خانه) → B6 FloatingSupportButton (۵۸/۵۵ + انیمیشن‌ها).
- ورودی: HEADER_ARCHITECTURE + header/*.json + mobile-navigation-panel.json.
- پذیرش: مقایسه components/desktop-header-full.png، page-header، mobile fullpage، navigation-open، floating-support.

## Stage C — First Fold

- C1 StoriesCarousel (۱۴ استوری، SPV matrix، autoplay 3000) → C2 HeroSlider (۳ fade، 7000، loop، pagination) + FlashOffersBox (تایمر) → C3 DoubleBannerSection → C4 validation فولد اول در ۱۳ Viewport.
- پذیرش: first-fold ×13 + hero-slider.png.

## Stage D — Product Component System

- D1 PriceBlock + DiscountBadge → D2 V1 Amazing → D3 V2 Smart → D4 V3 Related → D5 V4 Single → D6 V5 Story → D7 V6 SmList → D8 V7 Column → D9 CountdownTimer.
- پذیرش: ۱۶ component screenshot به‌ویژه ۵ کارت + hover + discounted؛ ±1/±2px.

## Stage E — Homepage Sections (S00–S16 به ترتیب واقعی)

| گام | سکشن | کامپوننت | اسلایدر config |
|---|---|---|---|
| E1 | S00 | StoriesCarousel | #2 |
| E2 | S01 | HeroSlider + FlashOffersBox | #5 |
| E3 | S02 | DoubleBannerSection | — |
| E4 | S03 | AmazingOffersSection#1 | #6 |
| E5 | S04 | CategoryCarousel | #7 |
| E6 | S05 | RelatedProductsGrid#1 | grid |
| E7 | S06 | SingleBannerSection | — |
| E8 | S07 | SmartProductsSection | #9 |
| E9 | S08 | TimedOffersSection (sm-list + related#1 + 487291) | #8 + #10 |
| E10 | S09 | ColumnProductsSection#1 | grid |
| E11 | S10 | AmazingOffersSection#2 | #11 |
| E12 | S11 | SingleProductCarousel | #12 |
| E13 | S12 | ColumnProductsSection#2 | grid |
| E14 | S13 | AmazingOffersSection#3 | #13 |
| E15 | S14 | RelatedProductsGrid#2 | grid |
| E16 | S15 | BlogArticlesCarousel | #15 |
| E17 | S16 | BrandsCarousel | #16 |

- در هر گام: مقایسه با fullpage مرجع (crop سکشن) در 1920 و 390؛ سپس گام بعد.

## Stage F — Footer & Floating

- F1 SiteFooter (۵ ستون + خبرنامه + مجوزها + social + copyright + scroll-top) → F2 یکپارچه‌سازی BottomNav overlap فوتر موبایل → F3 overlay/behavior نهایی.
- پذیرش: footer.png + فوتر موبایل h1391.8.

## Stage G — Responsive Completion

- G1 Desktop (5 VP) → G2 Tablet (2 VP) → G3 Mobile (6 VP) → G4 Breakpoint 767→768 + 1440→1600 → G5 Overflow (صفر) در ۳۰ عرض.
- ابزار: geometry.mjs + fullpage ×13.

## Stage H — Interaction Completion

- H1 dropdown (I01) → H2 sliders (I03/I07: drag/swipe/autoplay/loop) → H3 navigation (I04 آرشیو) → H4 hover/focus (I02) → H5 timers (I08) → H6 moon icon (I06 — آیکون، بدون پالت dark).
- پذیرش: interaction-test-matrix.

## Stage I — Visual Regression

- I1 اسکریپت‌های capture/compare/geometry → I2 fullpage ×13 → I3 first-fold ×13 → I4 components ×16 → I5 interactions → I6 اصلاح هندسی/تایپوگرافی/فاصله → I7 recapture.
- آستانه‌ها: VISUAL_REGRESSION_PLAN §۳.

## Stage J — Final QA

- J1 مرورگرها (Chromium پایه؛ سایرین در صورت ابزار) → J2 accessibility (landmark/alt/keyboard) → J3 performance (trace + CLS<0.1 هدف) → J4 console صفر → J5 asset loading 88/88 → J6 responsive نهایی → J7 review نهایی vs ۴۹ screenshot.

## وابستگی‌ها و ریسک‌های اجرا

| Stage | پیش‌نیاز | ریسک اصلی |
|---|---|---|
| A | — | preflight shift؛ فونت مجوز |
| B | A | هندسه هدر دو regime (161/121) |
| C | A+B | fade/pagination match |
| D | A | فرا-عینیت قیمت/فرمت |
| E | B+C+D | ترتیب/ارتفاع سکشن‌ها (6725px هدف) |
| F | E | فوتر موبایل |
| G | E | breakpoint 27.2px padding |
| H | B+E | dropdown geometry |
| I | E–H | پویاها (mask مستند) |
| J | I | — |

**نکته:** هر گام با کامیت مجزا؛ recapture پس از هر اصلاح؛ log در VALIDATION_REPORT پروژه.
