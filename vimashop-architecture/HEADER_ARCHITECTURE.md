# HEADER_ARCHITECTURE — معماری هدر، ناوبری و عناصر شناور

**مبنا:** `components/header/*.json` + `behavior/navigation.json` + `mobile-navigation-panel.json` + `sticky-step0/900.json` + DOM سکشن‌های 00/97/98.

## ۱. معماری کلی (Desktop)

```text
header.header-two (static — sticky نیست)
├── .top-banner-section (H01 — CampaignBanner)      a → /products, img w-100
└── .page-header (h=121, position:relative, z-10, padding 0 16px)
    ├── .container (1450/12)
    │   ├── .page-header--middle (h=75)
    │   │   ├── .row.align-items-center.justify-content-between
    │   │   │   ├── .col-md-2 (w241.7) → [Logo 125.4×38] + [ThemeIcon] [AccountIcon] [CartIcon+Badge 0]
    │   │   │   └── .col-md-8 (w966.7) → [Search 605.6×50] + [آرشیو محصولات btn 142.7×40]
    │   └── .page-header--bottom (h=46)
    │       ├── [VerticalMenu دسته‌بندی ها] (w1306.8) 
    │       └── [ContactInfo 0211234567 dir=ltr + ri-customer-service-2-fill] (w119.2)
```

- **هندسه @1920:** headerRoot 187.7 = بنر 66.7 + هدر 121 (middle 75 + bottom 46). @768–834: بنر ~27–29px و هدر nav-bar **161px**؛ @≥1024: هدر 121.
- **Sticky:** **خیر** — `sticky-step0` y=0 pos=static؛ `sticky-step900` y=−900 pos=static. هیچ sticky به هدر اضافه نمی‌شود.

## ۲. زیرسیستم‌های هدر دسکتاپ

### ۲.۱ CampaignBanner (C01)
- `<a href="/products"><img w-100 alt="تخفیف نوروزی"></a>`؛ دسکتاپ: `file.1768966309.85371.webp` (2880×100)؛ موبایل: `file.1736699119.52020.webp` (7000×500، alt «تخفیف های نوروزی جدید - موبایل»).
- دسکتاپ `d-md-block d-none`، موبایل `d-md-none`؛ ارتفاع relative به عرض (66.7 @1920، 44.4 @1280، 26.7 @768، ~28 @390).
- fontSize 0px روی wrapper (فاصله زیر img صفر).

### ۲.۲ Logo
- `file.1736631603.77232.webp` (natural 330×100)؛ rendered **125.4×38** دسکتاپ، **105.6×32** موبایل؛ alt «فروشگاه اینترنتی ویماشاپ»؛ href `/`.

### ۲.۳ Desktop Search
- `input.form-control.search-field.shadow-1.lts-05` — **605.6×50**، fontSize **16px/500**، lh24، letterSpacing −0.5px، radius **15px**، bg `rgb(235,238,243)`، رنگ متن `rgb(116,119,124)`، border 0، padding 10/20/10/10، `transition: box-shadow .3s`، dir rtl.
- placeholder: **«جستجوی سراسری ...»**.
- تعامل: بدون autocomplete ثبت‌شده (Unverified) → static.

### ۲.۴ دکمه «آرشیو محصولات»
- `btn.search-button--popular-search.lts-1` — 142.7×40، 14px/700، bg سفید، ink `rgb(33,37,41)`، r14، padding 0 16px، آیکون `ri-arrow-left-s-line`.
- رفتار: **ناوبری به صفحه آرشیو (route change) — نه dropdown** (`interactions.json` I04؛ `mega-menu-open.json` در واقع صفحه آرشیو را ثبت کرده).

### ۲.۵ آیکون‌های کاربری
| آیکون | کلاس | جزئیات |
|---|---|---|
| تم | `ri-moon-line` | کلیک = تعویض تم (I06)؛ state ثبت‌شده فقط `body#light` فعال → در بازسازی آیکون static با state light (dark Unverified) |
| اکانت | `ri-user-6-fill` | `user-helper--user-account-link el-center` → `/login`، 20×30 |
| سبد | `user-helper--shoping-cart-link btn btn-primary lts-05` | → `/cart`، 109.8×31، متن «سبد خرید» + `count-badage` **0** |

### ۲.۶ Main Navigation (ردیف پایین)
- **VerticalMenu:** عنوان «دسته‌بندی ها» (icon `ri-menu-4-line`) → ۱۰ آیتم؛ آیتم‌های دارای flyout (لوازم مصرفی خودرو، لوازم یدکی خودرو، لوازم صوتی و تصویری) با `.mega-menu-items` + سطح سوم `.mega-menu-final-items`.
- hover CSS ثبت‌شده: `.vertical-menu:hover a.vertical-menu-title{background:var(--primary);color:#fff}`.
- **وضعیت باز مگا-منو کپچر نشده** (فایل mega-menu-open اشتباهاً صفحه آرشیو را ثبت کرده) → بازسازی ساختار DOM از HTML سکشن 00؛ behavior open فقط با شواهد CSS hover.
- **ul.nav اصلی:** صفحه نخست (/) · مجله (/blog) · فروشنده شوید (/auth/seller/register) · پرسش های متداول (/faq) · تماس با ما (/form/contact-us).
- popular-search لینک‌ها (12px/400): کمپرسور، روغن موتور، موتور، چراغ پژو پارس، کنزاکس، J7 Prime.
- لیست کامل آیتم‌های دسته‌بندی (24 لینک با href واقعی): در `component-contracts/navigation.json` بخش nav.

### ۲.۷ ContactInfo
- «0211234567» → `tel:0211234567`، **dir=ltr**، icon `ri-customer-service-2-fill`.

## ۳. هدر موبایل (C03)

```text
.header-two @≤767 (h=143.1)
├── .top-banner-section.d-md-none (h≈27.8 — img موبایل)
└── .page-header-responsive.d-md-none.pb-2 (h=115, y27.8, padding 10px 12px 0, z-10)
    ├── [Hamburger 40×40 .navigation-container--icon.el-center.shadow-1 — ri-menu-3-line — data-bs-toggle=dropdown]
    ├── [Logo 105.6×32]
    ├── [ri-moon-line] [ri-user-6-fill → /login 18×27] [Cart → /cart 17.5×27 + badge 0 — ri-shopping-cart-line]
    └── [Search 366×42 placeholder «جستجوی سراسری ...»]
```

### MobileMenuDropdown (نه Drawer)
- `<ul.dropdown-menu.shadow-1.show>` — **160×257.5**، absolute، x221 y86.5، bg سفید، **r18**، `transform: translateY(42px)`، z-1000، overflowY hidden.
- آیتم‌ها (هرکدام 160×40، 16px/500، padding 8px 14.4px، `dropdown-item lts-05`): صفحه نخست / مجله / فروشنده شوید / پرسش های متداول / تماس با ما + ردیف تلفن «0211234567» (17px، `rgb(113,113,113)`).
- **باز/بسته:** کلیک همبرگر (I01)؛ **overlay: ندارد؛ scroll-lock: ندارد**؛ جهت باز شدن: زیر دکمه (translateY 42).
- Outside click / Escape: Bootstrap dropdown استاندارد بسته می‌شود — در بازسازی با click-outside listener معادل.
- مختصات دقیق باز: آیتم‌ها y94.5…254.5 (هر 40px)، تلفن y302.5.

## ۴. Mobile Bottom Navigation (C19)

```text
section.bottom-navigation-bar.d-block.d-md-none (fixed bottom, w:100%, h71.5, z-1000, padding-top 5)
└── div.bottom-navigation (h66.5, border-top dashed 1px #dfe3e9, bg #fffc, backdrop-filter blur(24px) saturate(180%),
    box-shadow: 0 8px 32px #1f29370f, 0 2px 8px #ffffff59, inset 0 1px #ffffffe6)
    └── ul.flex (li 23% w, margin 0 1%, r17)
        1. مجله          ri-blogger-line           → /blog            (70.8×49.5)
        2. دسته‌بندی      ri-apps-2-line            → /categories      (70.8×49.5)
        3. خانه ★        ri-home-6-line            → /                (70.8×53.5 — بلندتر/active)
        4. سبد خرید      ri-shopping-basket-line   → /cart            (70.8×49.5)
        5. ناحیه کاربری  ri-user-smile-line        → /user/dashboard  (70.8×49.5)
```

- آیکون 22px/25px رنگ `#999`؛ label 11px `#999`؛ letterSpacing −0.5px.
- **Active (صفحه اصلی = خانه):** `li.active i{color:var(--primary)}`؛ `li.active span{background:var(--primary);color:#fff;fw700;padding:2px 10px;r8px;shadow 0 5px 5px rgba(primary,.4)}`.
- عرض: full-width (نه 393 ثابت) — `width:100%`؛ آیتم‌ها 23%+1% margin.
- Safe-area: در مرجع **ندارد**؛ بازسازی هم بدون env() (تطابق مرجع) — یادداشت accessibility در REPORT.
- Footer overlap: ناوبری fixed است و روی فوتر موبایل می‌نشیند (مرجع همین رفتار)؛ padding انتهایی page-content در فاز پیاده‌سازی بر اساس اسکرین‌شات موبایل تنظیم می‌شود.
- Dark variant CSS ثبت شده (`#dark … background:#353542cc`) — مستند فقط.

## ۵. Floating Support Button (C20)

- `.support-floating-button` — دسکتاپ **58×58** right-offset 28px؛ موبایل **55×55** right 20px؛ fixed؛ z-9999.
- آیکون `ri-customer-service-2-fill` + انیمیشن‌های `supportPulse/supportGlow/pulseRing/iconGentle/circleLoop`.
- y ثبت‌شده scroll-polluted است؛ فاصله عمودی از اسکرین‌شات `desktop-floating-support.png` در پیاده‌سازی تنظیم می‌شود (bottom offset Unverified دقیق).
- عملکرد: سیستم پشتیبانی جدید ساخته نمی‌شود؛ فقط ظاهر + hover.

## ۶. State/Visibility Matrix هدر

| عنصر | ≤767 | ≥768 |
|---|---|---|
| CampaignBanner دسکتاپ img | hidden | visible |
| CampaignBanner موبایل img | visible | hidden |
| DesktopHeader | hidden | visible (161px @768–834، 121px @≥1024) |
| MobileHeader | visible (115px) | hidden |
| MobileMenuDropdown | on-click | n/a |
| BottomNavigation | visible | hidden |
| FloatingSupport | 55×55/20px | 58×58/28px |

## ۷. Accessibility

- همبرگر: `role="button"`, `aria-expanded`, `aria-controls`, `aria-label="منوی اصلی"`.
- ناوبری: `<nav aria-label="ناوبری اصلی">`، لینک‌های متنی مننام‌گذاری‌شده.
- سبد: `aria-label="سبد خرید، 0 کالا"`.
- جستجو: `<label class="sr-only">`.
- bottom-nav: `<nav aria-label="ناوبری پایین">` + `aria-current="page"` روی خانه.
