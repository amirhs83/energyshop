# DESIGN_SYSTEM_ARCHITECTURE — معماری سیستم طراحی

**مبنا:** ۱۵ فایل `vimashop-extraction/design-system/*.json` + Computed Styles ۱۷ عنصر کلیدی. هیچ سیستم جدید تحمیل نمی‌شود (MASTER PROMPT §11).

## ۱. معماری رنگ (Color Architecture)

### ۱.۱ تفکیک ۷۳۵ رنگ CSS

| گروه | تعریف | تعداد تقریبی | استفاده |
|---|---|---:|---|
| Actively Used (Core Tokens) | رنگ‌های computed/سکشن‌های اصلی صفحه | ~25 | توکن‌های §۱.۳ |
| Component-specific | `#3ecaf6` (عنوان hover/بیشتر)، `#fa4248` (تخفیف)، `#c4cbd6` (قیمت قدیم)، `#353542` (dark cards) | ~40 | توکن‌های component-level |
| Interaction Colors | `rgb(10,88,202)` (link hover)، `--secondary` (buttons/badges) | ~10 | interaction tokens |
| Theme Colors | `#dark` scope: `#262631…#848491` (dark-1..7) | ~20 | فقط مستند؛ dark پیاده‌سازی نمی‌شود |
| Unused/Unverified | PrimeVue palette (`#10b981`، `#f97316`، `#334155`…)، Bootstrap defaults، Inter theme | ~640 | توکن نمی‌شوند |

### ۱.۲ رنگ‌های Computed تأییدشده (keyComputedColors)

| کاربرد | مقدار |
|---|---|
| بدنه صفحه | `rgb(242,245,252)` (#F2F5FC) |
| متن اصلی | `rgb(33,37,41)` (#212529) |
| ورودی جستجو bg | `rgb(235,238,243)` |
| متن ورودی جستجو | `rgb(116,119,124)` |
| لینک عمومی (hover) | `rgb(10,88,202)` |
| دکمه عمومی bg | `rgb(255,255,255)` |
| لینک فوتر | `rgb(22,27,61)` (#161B3D) |
| پاراگراف عمومی | `rgb(110,119,133)` |

### ۱.۳ توکن‌های اصلی (Design Tokens)

| توکن | مقدار | منبع |
|---|---|---|
| `--c-primary` | `rgb(0,96,255)` | `--primary` در app-BMvuqEMP.css |
| `--c-primary-rgb` | `0, 96, 255` | `--primary-rgb` |
| `--c-secondary` (orange) | `rgb(248,162,3)` | `--secondary` |
| `--c-secondary-rgb` | `248,162,3` | `--secondary-rgb` |
| `--c-body-bg` | `rgb(242,245,252)` | computed body |
| `--c-ink` | `rgb(33,37,41)` | computed body color |
| `--c-ink-strong` | `#1c1c25` (قیمت فعلی) | `.product-price-now` |
| `--c-muted` | `rgb(110,119,133)` | پاراگراف |
| `--c-card` | `rgb(255,255,255)` | کارت‌ها |
| `--c-amazing-bg` | per-instance (پیش‌فرض نمونه `rgb(232,236,240)`) | inline style کارت‌ها |
| `--c-price-old` | `#c4cbd6` | `.product-price-old` |
| `--c-more` | `#3ecaf6` | `.product-list-header--more` |
| `--c-discount-red` | `#fa4248` | تخفیف/حذف |
| `--c-footer-link` | `rgb(22,27,61)` | footer a |
| `--c-search-bg` | `rgb(235,238,243)` | search input |
| `--c-search-ink` | `rgb(116,119,124)` | search input |

**قوانین:** رنگ‌های نزدیک اما متفاوت ادغام نمی‌شوند؛ رنگ کارت amazing از inline snapshot می‌آید نه توکن ثابت؛ dark tokens فقط در `themes/dark-unsupported.md` مستند می‌شوند.

## ۲. معماری تایپوگرافی

### ۲.۱ فونت‌ها

- **اصلی:** `IRANYekanX` (فایل‌های Light 300 / Regular 400 / Medium 500 / Bold 700 / ExtraBold 900 — woff2+woff). rendered family name در DOM: `IranYekanX`؛ body: `IranYekanX, tahoma`.
- **ثانویه:** AdobeClean (۶ وزن OTF) — در CSS مرجع @font-face دارد اما صفر استفاده رندرشده → **در پیاده‌سازی بارگذاری نمی‌شود** (performance).
- **RemixIcon:** فونت آیکون (`ri-*`).
- Inter var: استفاده نشده — حذف.
- fallback استفاده‌شده مرجع: tahoma (body فقط).

### ۲.۲ مقیاس واقعی رندرشده (1409 نود متن)

| سایز | کاربرد اصلی | نود | وزن‌ها با نود |
|---|---|---:|---|
| 16px | body/پایه، جستجو | 23 (14px body پایه است؛ 16 = body declare) | 400 |
| 14px | متن UI، فوتر، منو، دکمه، عناوین amazing/single | **749** | 400: 815 کل … |
| 13px | عنوان کارت ساده، پاراگراف | 218 | 500 |
| 12px | قیمت‌ها، badge، آیکون label | 170 | 700 |
| 11px | bottom-nav span، برچسب‌ها | 104 | 300 |
| 15px | عنوان smart card | 56 | — |
| 17px | شماره تماس dropdown | 3 | — |
| 40px | h1/h2 | 1 | — |
| سایزهای دیگر | 8/10/10.4/10.88/11.2/11.52/12.8/13.6/14.4/18/20.8 | مجموع ~75 | — |

وزن‌ها (کل): 400×815 · 700×282 · 500×224 · 300×48 · 600×14 · 800×11 · 900×11 · 100×4 → فایل‌محور فقط 300/400/500/700/900؛ بقیه سنتز مرورگر.

### ۲.۳ قواعد متن پرکاربرد

| عنصر | سایز/وزن/lh | جزئیات |
|---|---|---|
| body | 16px/400/24px | `IranYekanX, tahoma` |
| h1/h2 | 40px/500/48px | mb 8 |
| h3 (subtitle) | 14px/400/24px | mt10 mb8، min-height 46، overflow hidden |
| p | 13px/400/26px | justify، `rgb(110,119,133)` |
| عنوان کارت ساده | **13px/500/21.6px، max-height 46px** | دو خط، overflow hidden، align start |
| عنوان amazing | **14px/400/24px** | دسکتاپ hidden عنوان ساده در موبایل 500/21.6 |
| عنوان single | 14px/400/24px maxH55 **center** | — |
| عنوان smart | 15px/700/22.5px | — |
| عنوان story | 13px/400/15px | — |
| قیمت فعلی | 12–16px/700 | `#1c1c25`، چپ‌چین، لاتین+کاما |
| قیمت قدیم | 12px/400 | خط‌خورده `#c4cbd6` |
| دکمه عمومی | 14px/700/21px | letter-spacing −0.5px |
| فوتر link | 14px/400/21px | `rgb(22,27,61)` |
| bottom-nav | آیکون 22px + label 11px | رنگ `#999`؛ active: primary |
| span عمومی | 14px/700/21px | — |

### ۲.۴ letter-spacing

- `.lts-05` = `letter-spacing:-.5px; word-spacing:-1px` (جستجو، دکمه‌ها، قیمت‌ها، منوها)
- `.lts-1` = همان با `letter-spacing:-1px`؟ (دکمه آرشیو: `lts-1`) — واقعی: `.lts-05,.lts-1{letter-spacing:-.5px}`؛ `.lts-2{letter-spacing:-2px}`
- سایر decls: −.2/−.3/−.4/−.7/−1/−2px (باقی حفظ در CSS سکشن‌ها)

### ۲.۵ اعداد و قیمت

- اعداد لاتین با جداکننده کاما (`700,000`)؛ `hasPersianDigits: false`.
- قیمت چپ‌چین در RTL (`priceAlign: left`) → با `direction: ltr` روی بلوک عدد و `text-align: left` در flex انتهای RTL.
- واحد پول: DOM `toman-D-K3lGL1.svg` (svg تومان) در ساختار قیمت.
- «استعلام موجودی» برای محصولات بدون قیمت (۹ رخداد در ۸ محصول).

## ۳. معماری فاصله‌گذاری

| توکن | مقدار | منبع |
|---|---|---|
| کانتینر padding | **12px** (دسکتاپ ≥1600 و موبایل ≤767) | containers.json |
| کانتینر padding تبلت | **27.2px** (768–1440) | breakpoint-analysis |
| gap اسلایدرهای محصول | 15px (categories 15، smart 18، related 3/15/22، blog 17 — per-slider) | sliders.json (پیش‌فرض پروژه ۱۵ طبق گزارش) |
| margin سکشن‌ها | 25px پایه؛ 20/20 (S07، S15)؛ 20/35 (S08)؛ 0/20 (S02)؛ 20/25 (S16) | measurements 1920 |
| فوتر | mt 30 / mb 15 | computed |
| فاصله footer link gap | 16px | computed |
| کارت product margins | mt10 / mb30 | computed |

هیچ شبکه ۴/۸ پیکسلی تحمیل نمی‌شود؛ مقادیر اعشاری (21.6، 46، 165.2، 109.5، 66.7…) عیناً حفظ می‌شوند.

## ۴. Border & Radius

| عنصر | radius |
|---|---|
| کارت amazing | **20px** |
| تصویر کارت ساده | **15px** |
| جستجو | **15px** |
| دکمه عمومی | 14px |
| دکمه کنترلر amazing | 18px |
| منوی dropdown موبایل | 18px |
| کارت single-product-slider | 30px |
| کارت story | 10px |
| تصویر story | 10px؛ تصویر sm-list 20px |
| badge عمومی | 7px (`!important`) |
| «بیشتر» | 10px |
| discount amazing | `12px 12px 12px 4px` |
| discount single | `0 25px 25px` |
| bottom-nav li | 17px؛ label active 8px |
| footer link | 22px |
| کنترلر swiper | 8px |

Borderها: همه 0px none (بدون border مؤثر)؛ استثنا: bottom-nav `border-top: dashed 1px #dfe3e9`، تخفیف `dashed 1px #fa4248` (سایز کوچک).

## ۵. سایه‌ها

- `--shadow-1: .03` → `box-shadow: 0 3px 5px rgba(0,0,0,.03)!important` (کارت amazing، جستجو، همبرگر، spanهای تایمر، بنرها)
- Bootstrap: `--bs-box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)`، sm: `0 .125rem .25rem rgba(0,0,0,.075)`
- bottom-nav: `0 8px 32px #1f29370f, 0 2px 8px #ffffff59, inset 0 1px #ffffffe6`
- hover سایه کارت: Unverified (مستند در EXTRACTION_AUDIT §۵.۱)

## ۶. z-index

| عنصر | مقدار |
|---|---|
| اسلایدر container | 1 |
| هدر (هر دو نسخه) | 10 |
| منوی dropdown موبایل | 1000 |
| bottom-nav | 1000 |
| floating support | 9999 |
| مودال/استوری overlay | 10000 |

## ۷. Breakpoints واقعی

- **Bootstrap grid: 576 / 768 / 992 / 1200 / 1400** (از `breakpoints.json`)
- **سوییچ اصلی هدر/ناوبری: 767→768** (اسکن ۳۰ عرض)
- کنتینر padding: 12px در ≤767 و ≥1600؛ 27.2px در 768–1440؛ max-width 1450 از 1600 به بالا مؤثر.
- Breakpointهای Swiper مستقل: 120/320/350/360/480/530/540/600/768/992/1100/1200/1205/1250/1300 (per-slider در SLIDER_ARCHITECTURE.md).

## ۸. انیمیشن‌ها (مرتبط با صفحه اصلی)

| keyframe | استفاده |
|---|---|
| `supportPulse` / `supportGlow` / `pulseRing` / `iconGentle` | دکمه شناور پشتیبانی |
| `circleLoop` 0.7s | فلش دکمه شناور |
| `skeleton-loading` | placeholders (در مرجع مشاهده نشد؛ فقط در CSS) |
| `swiper-preloader-spin` | preloader اسلایدر |

Transitions ثبت‌شده: `box-shadow 0.3s` (جستجو)، `0.2s ease-in-out` (دکمه)، `all .3s ease` (بیشتر)، `all` (body و عناصر عمومی)، `0.2s` (story overlay).

## ۹. Strategy توکن‌ها

```
src/styles/tokens/global.css      → §۱.۳ (رنگ‌ها) + §۵ + §۶ + radius
src/styles/tokens/typography.css  → §۲
src/styles/tokens/spacing.css     → §۳
src/styles/global/reset.css       → override preflight با مقادیر مرجع
src/styles/global/base.css        → body/h1-h3/p/a/button real values
```

- **Semantic Tokens** فقط برای موارد بالا؛ **Component Tokens** (مثل کارت amazing) داخل همان کامپوننت با کلاس مرجع.
- Responsive Tokens با Tailwind breakpoints پروژه (md:768، sm:576، lg:992، xl:1200، 2xl:1400 + custom 1600).
- Dark: تعریف نمی‌شود؛ `body#light` پیش‌فرض.

خروجی JSON: `configuration/design-tokens.json`.
