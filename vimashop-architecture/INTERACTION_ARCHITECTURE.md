# INTERACTION_ARCHITECTURE — معماری وضعیت و تعاملات

**مبنا:** `behavior/interactions.json` (۸ مورد I01–I08) + `mobile-navigation-*.json` + `rtl-analysis.json` + `search.json` + `loading-states.json`.
**اصل:** فقط تعاملات دارای شواهد واقعی؛ هیچ رفتار فرضی (Story Modal، Dark Mode کامل، Autocomplete) ساخته نمی‌شود.

## ۱. فهرست تعاملات تأییدشده

| ID | تعامل | رفتار ثبت‌شده | State Owner | معماری پیاده‌سازی |
|---|---|---|---|---|
| I01 | کلیک همبرگر موبایل | باز شدن dropdown 160×257.5 زیر دکمه (translateY 42px)؛ بدون overlay؛ بدون scroll-lock | Local UI (MobileHeader) | `useState(open)` + click-outside؛ کلاس `show` مطابق مرجع |
| I02 | hover کارت ساده | نمایش سایه روی کارت (مقدار دقیق Unverified) + عنوان → `#3ecaf6` | CSS :hover | فقط CSS؛ بدون JS |
| I03 | autoplay اسلایدرها | ۱۷ اسلایدر، delay 3000–15000، disableOnInteraction:false | Swiper | config per-instance |
| I04 | کلیک «آرشیو محصولات» | route change به صفحه آرشیو (نه dropdown) | navigation | `<a>`/router push به مسیر آرشیو مقصد ثبت‌شده |
| I05 | اسکرول | هدر static می‌ماند (scrolls away)؛ floating support fixed | — | بدون sticky logic |
| I06 | کلیک moon icon | تعویض تم؛ فقط `body#light` فعال ثبت شده | Global UI (نیازمند تأیید) | آیکون رندر می‌شود؛ toggle کامل dark = Unverified → در فاز ۱ آیکون بدون سوییچ پالت (RISK/limitations) |
| I07 | drag/swipe اسلایدر | grabCursor فقط #10؛ loop فعال روی بیشتر | Swiper | config |
| I08 | countdown timers | بنر نوروزی/flash/amazing — اعداد لاتین، dynamic | Local (CountdownTimer) | `useCountdownTimer` با target مشخص از snapshot (مقدار اولیه کپچر: روز 814 / ساعت 01 / دقیقه 58 / ثانیه 20 — نمایشی) |

## ۲. گروه‌های State

### Local UI State
| State | Owner | Initial | Update | Consumers |
|---|---|---|---|---|
| mobileMenuOpen | MobileHeader | false | click/outside-click | dropdown panel |
| carousel active index | SwilerSlider instance | 0 | drag/autoplay | self (realtime) |
| hover/focus | CSS | — | pointer | styles |
| countdown remaining | CountdownTimer | از snapshot/تولید runtime | setInterval 1s | ۴ خانه تایمر |

### Global UI State
- **Theme:** فقط ثابت light (`body#light`) در فاز ۱؛ معماری toggle به‌عنوان نیازمند تأیید کارفرما (پالت dark استخراج نشده).
- Shared navigation/overlay state: مورد نیاز واقعی نیست (بدون overlay).

### Data State
- Homepage snapshot (products/categories/banners/stories/blogs/nav/footerLinks) — Server-rendered؛ هیچ client fetch.
- Carousel data — props از سرور.

### Future Backend State (فقط قرارداد)
- Auth / Cart (badge 0 static) / Orders / Availability — مدل‌ها در DATA_ARCHITECTURE §۶؛ بدون پیاده‌سازی.

## ۳. رفتارهای دقیق ثبت‌شده

### منوی موبایل
- Panel: `ul.dropdown-menu.shadow-1.show`، w160 h257.5، r18، bg سفید، z-1000، translateY(42px)، overflowY hidden.
- آیتم 160×40 هرکدام؛ 6 آیتم + تلفن.
- Open/close: بدون انیمیشن ثبت‌شده (transition فقط `all` روی container) → در بازسازی transition کوتاه 0.15s opacity/translate مطابق Bootstrap پیش‌فرض؛ در Visual Regression با mask مقایسه.
- Outside click: بسته می‌شود (استاندارد Bootstrap)؛ Escape هم.
- Keyboard: focus روی دکمه با Enter/Space باز؛ آیتم‌ها tab-able.

### Story widget
- مودال fade 420×740 ثبت شده؛ کلیک/رفتار کامل Unverified → فاز ۱: نوار static؛ کلیک کاری نمی‌کند (مطابق محدودیت).

### Search
- Desktop input 605.6×50، mobile 366×42؛ submit → ناوبری به جستجو (سایت مرجع؛ فرم GET ثبت نشده) → فاز ۱: فیلد static با placeholder؛ submit به `/products` مسیر آرشیو (رفتار I04 هم‌خوان) — بدون autocomplete.

### Cart/Account
- badge ثابت 0 (state سرور ثبت نشده)؛ لینک‌ها `/cart`، `/login` — static.

## ۴. RTL Interaction Rules

- اسلایدرها `swiper-rtl` (راست→چپ)؛ دکمه‌های بعدی/قبلی semantic RTL.
- قیمت‌ها بلوک LTR داخل RTL (اعداد لاتین + کاما، چپ‌چین).
- آیکون‌ها بدون mirror خودکار؛ فلش‌ها مطابق DOM مرجع (`ri-arrow-left-s-line` به چپ اشاره می‌کند در RTL — عیناً حفظ).
- ترکیب فارسی/انگلیسی عنوان‌ها با `<bdi>`/unicode-bidi در صورت نیاز — بدون تغییر بصری.

## ۵. ممنوعیات

- Story Modal فرضی، Drawer تمام‌صفحه (منو dropdown است)، Sticky Header، Skeleton Loader، سیستم پشتیبانی جدید، Autocomplete ساختگی — همه ممنوع.
- Dark Mode پالت‌سازی ممنوع تا تأیید کارفرما.
