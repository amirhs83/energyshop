# PRODUCT_CARD_ARCHITECTURE — معماری هفت نوع کارت محصول

**مبنا:** `components/product-cards/desktop-card-analysis.json` (@1280) + `mobile-card-analysis.json` (@390) + `desktop-1920x1080-cards.json` (@1920) + DOM سکشن‌ها + `behavior/rtl-analysis.json`.
**قانون:** ۷ لایه بصری مستقل؛ داده مشترک، ظاهر جدا (MASTER PROMPT §12). هیچ ProductCard عمومی تقریب‌زننده ساخته نمی‌شود.

## ۰. ساختار داده مشترک (Data Contract — نه لایه بصری)

```ts
interface ProductRecord {          // از snapshot واقعی
  title: string;                   // فارسی + کد مدل + انگلیسی
  url: string;                     // لینک واقعی
  image: string;                   // webp واقعی
  imageNatural: { w: number; h: number };
  prices: { cls: string; text: string }[];   // «700,000» یا «استعلام موجودی»
  discountText: string | null;     // "8" | "16" | "محصول ویژه" | null
  availabilityText: string | null; // همیشه null در snapshot
  cardClass: string;               // نوع کارت مرجع
}
```

- **قیمت:** string لاتین + کاما؛ بدون «تومان» در رکورد (svg تومان در DOM). قالب‌بندی: `PriceBlock` مستقل.
- بدون قیمت عمومی → عیناً «استعلام موجودی» (۹ رخداد).
- هیچ تخفیف/قیمت جدیدی تولید نمی‌شود.

## ۱. Variant 01 — Amazing Product Card (V1)

| ویژگی | دسکتاپ @1280/@1920 | موبایل @390 |
|---|---|---|
| سلکتور | `.card.amazing-product--card.shadow-1` | همان |
| ابعاد | 165.2×358 (@1920 slide) | 366×412 |
| bg | inline per-instance (`rgb(232,236,240)` نمونه؛ گاهی `rgb(245,234,215)`) | همان |
| radius / shadow | 20px / shadow-1 (`0 3px 5px rgba(0,0,0,.03)`) | همان |
| discount badge | bg `rgb(248,162,3)`، متن سفید 12px، radius `12px 12px 12px 4px` | همان با %11 |
| تصویر کنترلر | 180×96.9، `d-md-block d-none mb-4` (فقط دسکتاپ) | 0×0 hidden |
| عنوان | 14px/400/24px، maxH 46، hidden در نمای موبایل | 14px/500/21.6px |
| قیمت | «1,800,000» 12px/500 `rgb(196,203,214)` + قیمت فعلی | «1,200,000» 12px/500 |
| تایمر | در ستون کنترل سکشن (نه کارت): ۴ span `shadow-1` — DOM order ثانیه/دقیقه/ساعت/روز (۸۱۴/۰۱/۵۸/۲۰ در لحظه کپچر) | — |
| تعداد اسلاید per سکشن | S03=10، S10=8، S13=10 | SPV2 |

**DOM ساختار:** `[a.product--link overlay] > [badge%] [img controller (desktop)] [title] [price rows old+now]`.

## ۲. Variant 02 — Smart Product Card (V2)

- سلکتور `.smart-product--card`؛ کارت بزرگ 396.7px @1280 (full-bleed 1426 @1920، h549.7)؛ bg transparent، r0، بدون سایه.
- تصویر 100×100 r15 (`product--img ms-0`)؛ عنوان 15px/700/22.5؛ قیمت 14px/700 `rgb(28,28,37)`؛ badge «9» نارنجی.
- اسلایدر 3تایی SPV، gap 18، autoplay 8000، loop.

## ۳. Variant 03 — Related / Simple Product Card (V3)

- سلکتور `.related-product-container .card` (grid) + `.card.product` (کارت پایه).
- ابعاد: 191.8×292 @1280 · **225.2×292 @1920** · 161.5×304 @390.
- تصویر 130×130 r15 `object-fit: fill`، lazy.
- عنوان **13px/500/21.6px، max-height 46px، overflow hidden، align start**.
- قیمت: قدیم 12px/500 `#c4cbd6` + فعلی 14px/700 `rgb(28,28,37)` یا «استعلام موجودی» (12/500 fs-8).
- badge تخفیف: `.discount-percent.bg-secondary.shadow-1` + `ri-percent-fill` نارنجی؛ hover: عنوان → `#3ecaf6`.
- grid: 15 کارت ثبت‌شده؛ ستون‌ها per breakpoint از `slider-viewport-matrix` (دسکتاپ grid، بدون swiper).

## ۴. Variant 04 — Single Product Slider Card (V4)

- سلکتور `.single-product-slider .card`؛ 273.2×390 @1920 (r30) · 233.2×390 @1280.
- تصویر 180×180 r15 (موبایل 130×130)؛ عنوان 14px/400/24px maxH55 **center**؛ قیمت 13px/300 `#c4cbd6`.
- badge دو حالت: «محصول ویژه» bg `rgb(217,220,233)` ink `rgb(122,125,134)` 11px r`0 25px 25px` / درصد نارنجی 11px.
- اسلایدر 9 اسلاید، 5 SPV، gap 15، autoplay 8000، loop (slider id 672837).

## ۵. Variant 05 — Story Product (V5)

- سلکتور `.story-product`؛ 400×72 (دسکتاپ) / 370×72 (موبایل)؛ داخل مودال استوری (420×740 fade).
- تصویر 60×60 r10 **cover**؛ عنوان 13px/400/15px؛ قیمت 14px/700 `rgb(28,28,37)`؛ badge «8» 11px.
- نوار استوری بالای صفحه: دایره 102.2px + رینگ رنگی (`.story-container` static CSS؛ keyframe نداریم).
- رفتار کلیک مودال: Unverified → نوار static در فاز ۱.

## ۶. Variant 06 — Small Product List (V6)

- سلکتور `.sm-product-list-type-1` (col-lg-4 d-flex)؛ 416.5×301.7 @1280 · 483.3×301.7 @1920 · 390×299.2 full-bleed @390.
- bg transparent، padding `0 12px`؛ تصویر 70×70 r20 `shadow-smooth-1`؛ عنوان 14px/400/16.8px.
- قیمت 16px/900 `rgb(0,96,255)` («1,000,000»)؛ بدون badge.
- hover CSS: `.product-simple-list:hover .product--img{opacity:.9;border-radius:50px}` و `.hover .product--title{opacity:.7}`.
- در S08 کنار related carousel؛ در snapshot با href category `?latest=1`.

## ۷. Variant 07 — Column Product Card (V7)

- سلکتور `.column-product-container .card` (product-horizontal)؛ 305.4×132 @1280 · **355.5×132 @1920** · 365×132 @390.
- **افقی: تصویر 65×65 r15 سمت راست، اطلاعات سمت چپ**؛ عنوان 14px/500/24px؛ قیمت 15px/700 `rgb(28,28,37)`.
- بدون badge در snapshot؛ hover عنوان → `#3ecaf6`.
- ۱۲ کارت در هر سکشن ×2؛ header «محبوب ترین محصولات» / «پربازدید ترین محصولات» + «بیشتر».

## ۸. Product State Architecture (تأییدشده از snapshot)

| حالت | رندر | منبع |
|---|---|---|
| Normal | قیمت فعلی بولد، بدون badge | 15 رکورد `discountText:null` |
| Discounted | badge درصد + قیمت قدیم خط‌خورده + قیمت فعلی | discountText: 3..20 |
| Without public price | «استعلام موجودی» | cls `fs-8` |
| «محصول ویژه» | badge خاکستری V4 | discountText:"محصول ویژه" |
| Long title | max-height + overflow hidden (46px ساده / 55px single) | computed |
| Short title | همان ارتفاع min | computed |
| Hover | عنوان → `#3ecaf6`؛ سایه (Unverified دقیق) | CSS + screenshot hover |
| Focus | `:focus-visible` outline استاندارد؛ در مرجع ثبت نشده → بدون تغییر | — |

## ۹. قوانین قالب‌بندی قیمت (مستقل از کامپوننت)

1. اعداد لاتین با جداکننده کاما، بدون فارسی‌سازی (`hasPersianDigits:false`).
2. تراز: بلوک قیمت `justify-content-end` در RTL → flush چپ.
3. ترتیب بصری: قیمت قدیم (خط‌خورده) + درصد → قیمت فعلی + svg تومان.
4. `PriceBlock` ورودی: `prices[]`, `discountText`, `variant`؛ خروجی مطابق DOM مرجع با کلاس‌های `product-price-now fw-bold lts-05`.

## ۱۰. CSS Ownership

- هر variant فایل CSS خودش: `amazing.css / smart.css / related.css / single.css / story.css / small-list.css / column.css` + shared `price.css`.
- کلاس‌های مرجع حفظ می‌شوند؛ بدون `!important` جز جاهایی که مرجع دارد (badge 7px).
- JSON کامل: `component-contracts/product-card-variants.json`.
