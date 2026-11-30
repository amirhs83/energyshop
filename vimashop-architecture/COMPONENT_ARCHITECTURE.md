# COMPONENT_ARCHITECTURE — معماری کامپوننت‌ها (C01–C20)

**مبنا:** `components/component-index.json` · **قانون:** کامپوننت‌های متفاوت ادغام نمی‌شوند؛ سکشن‌های تکراری از کامپوننت مشترک با config/داده مستقل استفاده می‌کنند.

## ۱. درخت کامپوننت‌ها

```text
AppShell (src/app/layout.tsx — html lang=fa dir=rtl, fonts, tokens)
└── MainLayout (page-wrapper)
    ├── HeaderCluster
    │   ├── CampaignBanner        (C01 — دسکتاپ/موبایل variant با img جدا)
    │   ├── DesktopHeader         (C02: LogoBar + SearchBar + UserActions + MainNav + ContactInfo)
    │   └── MobileHeader          (C03: Hamburger + Logo + UserActions + Search + MobileMenuDropdown)
    ├── homepage/Homepage         (page-content)
    │   ├── StoriesCarousel       (C04)
    │   ├── HeroSlider + FlashOffersBox (C05)
    │   ├── DoubleBannerSection   (C07)
    │   ├── AmazingOffersSection  (C09) ×3 با props مستقل
    │   ├── CategoryCarousel      (C08)
    │   ├── RelatedProductsGrid   (C11) ×2
    │   ├── SingleBannerSection   (C12)
    │   ├── SmartProductsSection  (C13)
    │   ├── TimedOffersSection    (C06/C10)
    │   ├── ColumnProductsSection (C15) ×2
    │   ├── SingleProductCarousel (C14)
    │   ├── BlogArticlesCarousel  (C16)
    │   └── BrandsCarousel        (C17)
    ├── SiteFooter                (C18)
    ├── FloatingSupportButton     (C20)
    └── MobileBottomNavigation    (C19 — فقط ≤767)
```

## ۲. فهرست C01–C20 با قرارداد

نمونه قرارداد کامل برای C09؛ سایر موارد به‌صورت فشرده. قرارداد JSON کامل: `component-contracts/component-map.json`.

### C09 — AmazingOffersSection (نمونه قرارداد کامل)

| فیلد | مقدار |
|---|---|
| Component ID | C09 |
| Name | AmazingOffersSection |
| Reference Selector | `.amazing-product-container` (component-938815/439282/515656) |
| Responsibility | رندر سکشن شگفت‌انگیز: ستون کنترل + اسلایدر کارت amazing + تایمر |
| Inputs | `{ id, title, slides: AmazingProduct[], heroImage, viewAllUrl, timer }` |
| Props | فقط داده و config؛ هیچ هاردکد سکشنی |
| Output | section DOM مطابق مرجع |
| Events | click card → product URL؛ click مشاهده محصولات → `/products?vip=1`؛ tick تایمر (local) |
| State | countdown local (`useCountdownTimer`) |
| Dependencies | SwiperSlider (#amazing config)، AmazingProductCard (V1)، CountdownTimer، AssetMap |
| Child Components | AmazingProductCard ×N |
| Responsive Variants | دسکتاپ: کارت 165.2×358، SPV6؛ موبایل: کارت 366×412، SPV2، کنترلر img hidden |
| Styling | bg per-instance از snapshot؛ radius 20؛ shadow-1؛ tokens |
| Accessibility | ul/li اسلاید، aria-label اسلایدر، لینک‌های مننام‌گذاری‌شده |
| Assets | controller img 180×96.9 (دسکتاپ) + تصاویر محصولات |
| Data | products با `cardClass:"card amazing-product--card shadow-1"` + placement map |
| Error Handling | اسلاید خالی → سکشن بدون اسلاید رندر می‌شود؛ تصویر ناموجود → img بدون شکستن layout |
| Test | geometry @1920/@390، تعداد اسلاید 10/8/10، autoplay 15000، مقایسه اسکرین‌شات |
| Screenshot | `screenshots/components/desktop-product-card-amazing.png` |

### فهرست فشرده C01–C20

| ID | کامپوننت | سلکتور مرجع | مسیر پیاده‌سازی | نوع | Visibility D/T/M | فایل مشخصات مرحله ۱ |
|---|---|---|---|---|---|---|
| C01 | CampaignBanner | `.top-banner-section` | components/header/CampaignBanner.tsx | announcement-bar | ✓/✓/✗ | header/desktop-header-analysis.json |
| C02 | DesktopHeader | `.page-header` | components/header/DesktopHeader.tsx | header | ✓/✓/✗ | همان + dom-structure |
| C03 | MobileHeader | `.page-header-responsive` | components/header/MobileHeader.tsx | header | ✗/✗/✓ | mobile-header-analysis.json |
| C04 | StoriesCarousel | `.swiper-stories-slider-*` | sections/homepage/StoriesCarousel.tsx | carousel | ✓/✓/✓ | behavior/sliders.json#2 |
| C05 | HeroSlider | `.swiper-main-slider-*` | sections/homepage/HeroSlider.tsx | slider | ✓/✓/✓ | sliders.json#5 + screenshots |
| C06 | TimedOffersCarousel | `swiper-related-product-slider-580757` | sections/homepage/TimedOffersSection.tsx | carousel | ✓/✓/✓ | sliders.json#8 |
| C07 | DoubleBannerSection | `.banner-middle-2th` | sections/homepage/DoubleBannerSection.tsx | banner | ✓/✓/✓ | banners-analysis.json |
| C08 | CategoryCarousel | `.swiper-categories-slider-710525` | sections/homepage/CategoryCarousel.tsx | carousel | ✓/✓/✓ | data/categories.json + sliders.json#7 |
| C09 | AmazingOffersSection | `.amazing-product-container` | sections/homepage/AmazingOffersSection.tsx | offers | ✓/✓/✓ | product-cards/* |
| C10 | SmProductListCard | `.sm-product-list-type-1` | components/products/small-list/SmProductListCard.tsx | product-card | ✓/✓/✓ | product-cards/* |
| C11 | RelatedProductsGrid | `.related-product-container` | sections/homepage/RelatedProductsGrid.tsx | grid | ✓/✓/✓ | product-cards/* |
| C12 | SingleBannerSection | `.banner-middle-1th` | sections/homepage/SingleBannerSection.tsx | banner | ✓/✓/✓ | banners-analysis.json |
| C13 | SmartProductsSection | `.smart-product-container` | sections/homepage/SmartProductsSection.tsx | slider | ✓/✓/✓ | sliders.json#9 |
| C14 | SingleProductCarousel | `.single-product-slider` | sections/homepage/SingleProductCarousel.tsx | carousel | ✓/✓/✓ | sliders.json#12 |
| C15 | ColumnProductsSection | `.column-product-container` | sections/homepage/ColumnProductsSection.tsx | columns | ✓/✓/✓ | product-cards/* |
| C16 | BlogArticlesCarousel | `.blog-article-image-box-container` | sections/homepage/BlogArticlesCarousel.tsx | carousel | ✓/✓/✓ | sliders.json#15 |
| C17 | BrandsCarousel | `.swiper-brands-slider-202563` | sections/homepage/BrandsCarousel.tsx | carousel | ✓/✓/✓ | sliders.json#16 |
| C18 | SiteFooter | `footer.ft-footer` | components/footer/SiteFooter.tsx | footer | ✓/✓/✓ | footer/footer-analysis.json |
| C19 | MobileBottomNavigation | `.bottom-navigation-bar` | components/floating/MobileBottomNavigation.tsx | bottom-nav | ✗/✗/✓ | header/mobile-bottom-navigation.json |
| C20 | FloatingSupportButton | `.support-floating-button` | components/floating/FloatingSupportButton.tsx | widget | ✓/✓/✓ | measurements + CSS انیمیشن |

## ۳. کامپوننت‌های عمومی (فقط با اثبات عدم تغییر DOM/CSS)

| کامپوننت | مسئولیت | دلیل استخراج |
|---|---|---|
| SwiperSlider | wrapper client-side Swiper 11 با config props | ۱۷ instance، یک زیرساخت با config مستقل (MASTER PROMPT §10 اجازه استفاده مجدد زیرساخت) |
| CountdownTimer | تایمر ۴ خانه با اعداد لاتین | ۴ محل استفاده (بنر کمپین/flash/amazing ×3) |
| SectionHeader | عنوان سکشن + bullet + «بیشتر» | الگوی تکرارشونده S05/S09/S12/S14/S16 |
| PriceBlock | رندر قیمت: قیمت فعلی بولد، قدیم خط‌خورده، «استعلام موجودی» | قوانین قالب‌بندی مستقل از کامپوننت نمایشی (MASTER PROMPT §12) |
| DiscountBadge | badge درصد/«محصول ویژه» | ۲ حالت ثبت‌شده |

## ۴. قوانین معماری

1. هر کامپوننت: Server Component پیش‌فرض؛ فقط کامپوننت‌های تعاملی (Swiper، Countdown، MobileMenu، ThemeIcon) `'use client'`.
2. هیچ کامپوننتی به کامپوننت دیگر ارجاع مستقیم نسازی ندارد؛ همه از props/config تغذیه می‌شوند (data-driven).
3. سکشن‌های تکراری (amazing ×3، columns ×2، grid ×2، banner ×2) هرکدام entry مستقل در `homepage-layout.json` دارند؛ داده/تنظیمات/جایگاه جدا.
4. Overengineering ممنوع: فایل مشترک فقط برای موارد جدول §۳.
5. نام کلاس‌های مرجع در DOM خروجی حفظ می‌شوند (`amazing-product--card`، `column-product-container` و…) برای قابلیت مقایسه Visual Regression.

## ۵. وابستگی‌ها

نقشه کامل: `component-contracts/dependency-map.json`.
