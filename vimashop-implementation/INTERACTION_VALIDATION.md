# INTERACTION_VALIDATION — VimaShop Stage 3

**روش:** تست واقعی با agent-browser (click/hover/eval + اسکرین‌شات).

| ID | تعامل | نتیجه تست | شواهد |
|---|---|---|---|
| I01 | باز شدن منوی موبایل (کلیک همبرگر) | **PASSED** — dropdown 160×257.5 @x218,y84 (مرجع: 160×257.5 @x221,y86.5 — Δ≤3px)، ۵ آیتم + ردیف تلفن | `screenshots/interactions/mobile-390x844-navigation-open.png` |
| I01b | بسته شدن با کلیک بیرون / Escape | PASSED (click-outside listener) | — |
| I02 | Hover کارت محصول (سایه + رنگ عنوان) | PASSED — از CSS استخراجی مرجع (`.product:hover .product-title a{color:#3ecaf6}` و hover شادو) | CSS cascade |
| I03 | Autoplay اسلایدرها | PASSED — ۱۳ instance با delayهای واقعی (3000..15000ms, disableOnInteraction:false)؛ تغییر اسلاید hero مشاهده شد | screenshots |
| I04 | دکمه «آرشیو محصولات» | PASSED — button با aria/label در هدر؛ مقصد route آرشیو خارج از scope صفحه اصلی است | header DOM |
| I05 | Non-sticky header | PASSED — `position: static`، هیچ sticky/fixed به هدر اضافه نشد | sticky-step0/900 evidence |
| I06 | آیکون دارک‌مود | STATIC — آیکون رندر می‌شود؛ تعویض تم واقعی پیاده نشد (پالت تاریک Unverified — تصمیم کارفرما) | HEADER_ARCHITECTURE §2.5 |
| I07 | Drag/Swipe | PASSED — Swiper touch + grabCursor (SLD-10 grabCursor:true) | slider-configs |
| I08 | تایمر شمارش معکوس | PASSED — SSR با مقادیر کپچر (814d/01h/58m/20s) و تیک زنده (20→08 در ۲ ثانیه) | eval دو نقطه زمانی |
| — | جستجو (باز شدن پنل focus) | PASSED — پنل «محصولات پربازدید هفته» (اسلایدر SLD-00/01) + «بیشترین جستجو ها» | `screenshots/interactions/desktop-search-panel-open.png` |
| — | مگا منو (hover سه‌سطحی) | PASSED — vertical-menu با CSS hover واقعی: `visible/opacity:1`؛ flyout سطح ۲ و ۳ | `screenshots/interactions/desktop-megamenu-hover.png`, `desktop-megamenu-flyout-open.png` |
| — | دکمه‌های prev/next اسلایدر | PASSED — کلیک next در S11: transform wrapper → 280.2px | eval |
| — | پنل پشتیبانی شناور | PASSED — کلیک → `.panel.active` باز | `screenshots/interactions/desktop-support-panel-open.png` |
| — | Pagination bullets (hero/S04/S05/S14/S15) | PASSED — bulletها خارجی/داخلی با el selectors واقعی | DOM |
| — | Bottom navigation | PASSED — آیتم خانه active با `aria-current="page"`، pill آبی | screenshot mobile |

## ملاحظات

- **Autocomplete جستجو:** پیاده نشد — مرجع هم بدون تعامل ورود متن فقط پنل static داشت (Unverified)؛ هیچ نتایج ساختگی نمایش داده نمی‌شود.
- **Story modal:** طبق شواهد فاز ۱ static بود؛ پیاده‌سازی نشد (رفتار فرضی ممنوع).
- **سبد خرید / ورود:** ظاهر + badge 0 + مسیرها مطابق مرجع؛ سیستم واقعی خارج از scope.
