# SLIDER_ARCHITECTURE — معماری ۱۷ اسلایدر Swiper

**مبنا:** `behavior/sliders.json` (17 instance، کپچر @1280×800) + `rtl-analysis.json` + `interactions.json`.
**کتابخانه:** Swiper 11 واقعی — بدون تقریب. همه‌ی پارامترهای ست‌نشده در مرجع، ست نمی‌شوند.

## ۰. پارامترهای عمومی (همه instanceها)

| پارامتر | مقدار | پارامتر | مقدار |
|---|---|---|---|
| direction | horizontal | freeMode | true |
| speed | 300 | disableOnInteraction (autoplay) | false |
| navigation arrows | **ندارد** | scrollbar | ندارد |
| slidesPerGroup / initialSlide / centeredSlides / rewind | **ست نشده** (پیش‌فرض) | grabCursor | false جز #10 |
| pagination | فقط هیرو (#5) — clickable | loop | per-instance |

## ۱. پیکربندی کامل ۱۷ instance

| # | Instance ID | سکشن | Slides | slideW | SPV | spaceBetween | loop | autoplay | effect | Breakpoints (min-width: {spv, space}) | نکته |
|---|---|---|---:|---:|---|---:|---|---:|---|---|---|
| 0 | swiper-history-product-list (a) | مخفی | 6 | 0 | "auto" | 10 | false | 3000 | slide | null | ویجت تاریخچه؛ hidden |
| 1 | swiper-history-product-list (b) | مخفی | 6 | 0 | "auto" | 10 | false | 3000 | slide | null | تکرار همان ویجت |
| 2 | swiper-stories-slider-JxSgQp1Qt8 | S00 نوار استوری | 14 | 102.2 | 12→13 | 0 | false | 3000 | slide | 120:{3,0} 350:{4,0} 480:{5,0} 610:{6,0} 768:{7,0} 992:{9,0} 1100:{11,0} 1200:{12,0} 1300:{13,0} | strip |
| 3 | swiper-story-slider-JxSgQp1Qt8 (fade) | مودال استوری | 14 | 420 | 1 | 0 | false | 3000 | **fade** | null | 420×740؛ behavior کلیک Unverified |
| 4 | wrapper col-lg-8 (بدون init) | S01 | 3 | 809 | — | — | — | — | — | null | فقط container؛ pagination HTML دارد |
| 5 | **swiper-main-slider-335511** | S01 هیرو | 3 | 809 | 1 | 0 | **true** | **7000** | **fade** | null | pagination clickable |
| 6 | swiper-amazing-product-slider-938815 | S03 | 10 | 165.2 | 6 | 0 | true | **15000** | slide | 120:{1,0} 360:{2,0} 530:{3,0} 768:{4,0} 992:{5,0} 1250:{6,0} | amazing #1 |
| 7 | swiper-categories-slider-710525 | S04 | 10 | 109.1 | 10 | 15 | false | 10000 | slide | 120:{2,5} 320:{4,8} 540:{5,10} 768:{6,10} 992:{7,15} 1200:{9,15} 1250:{10,15} | gap 15 |
| 8 | swiper-related-product-slider-580757 | S08 | 8 | 191.8 | 6 | 3 | true | 8000 | slide | 120:{1,1} 360:{2,3} 600:{3,3} 768:{4,3} 992:{5,3} 1205:{6,3} | کنار sm-list |
| 9 | swiper-smart-product-slider-588972 | S07 | 4 | 396.7 | 3 | 18 | true | 8000 | slide | 120:{1,15} 600:{1,15} 768:{2,15} 992:{3,18} | smart |
| 10 | swiper-related-product-slider-487291 | S08-مکمل | 12 | 109.4 | **9.5** | 22 | **false** | 8000 | slide | 120:{2.5,8} 340:{3.5,8} 576:{4.5,12} 768:{5.5,16} 992:{7.5,18} 1200:{9.5,22} | SPV اعشاری؛ grabCursor唯一 |
| 11 | swiper-amazing-product-slider-439282 | S10 | **8** | 165.2 | 6 | 0 | true | 15000 | slide | = #6 | amazing #2 |
| 12 | swiper-related-product-slider-672837 | S11 | 9 | 233.2 | 5 | 15 | true | 8000 | slide | 120:{1,1} 350:{2,5} 550:{2,5} 768:{3,5} 992:{4,10} 1205:{5,15} | single-product-slider |
| 13 | swiper-amazing-product-slider-515656 | S13 | 10 | 165.2 | 6 | 0 | true | 15000 | slide | = #6 | amazing #3 |
| 14 | swiper-related-product-slider-118662 | S14 | 7 | 191.8 | 6 | 3 | true | 8000 | slide | = #8 | related #4 |
| 15 | swiper-normal-article-slider-819899 | S15 | 12 | 293.8 | 4 | 17 | true | 8000 | slide | 120:{1,15} 600:{2,15} 768:{3,16} 992:{4,17} | blog |
| 16 | swiper-brands-slider-202563 | S16 | 12 | 158 | 7 | 0 | true | 10000 | slide | 120:{spv2} 320:{3} 540:{4} 768:{5} 992:{6} 1200:{7} | بدون space داخل bp |

**گروه‌های تکراری:** history ×2 (مخفی) · stories ×2 (strip+modal) · amazing ×3 (#6/#11/#13) · related ×4 (#8/#10/#12/#14 — سه کانفیگ متفاوت).

## ۲. معماری زیرساخت

```ts
// src/components/common/SwiperSlider.tsx ('use client')
interface SliderConfig {
  instanceId: string;          // مطابق مرجع
  slides: ReactNode[];
  params: SwiperOptions;       // عیناً از configuration/slider-configurations.json
  rtl: true;                   // swiper-rtl
  className?: string;          // کلاس مرجع
}
```

- **RTL:** Swiper با `containerModifierClass` و dir rtl روی wrapper؛ `firstCardX=1874.2` در rtl-analysis → جریان راست→چپ صحیح Swiper RTL.
- **Autoplay:** `{ delay, disableOnInteraction:false }`؛ **Loop:** `loop:true` فقط روی instanceهای جدول؛ **Fade:** فقط هیرو (#5) و مودال استوری (#3) با `effect:'fade'` + `fadeEffect:{crossFade:true}` (رفتار مرجع fade؛ crossfade از CSS مرجع swiper-fade).
- **Pagination هیرو:** `el: '.swiper-pagination'`, `clickable:true` — bullet style از CSS مرجع (سفید/active primary).
- **Negative gap artifact:** ثبت نشده در config؛ `spaceBetween` جدول معتبر است.
- **Lifecycle:** init در useEffect پس از mount (client)، `destroy:true, cleanupOnDestroy` برای HMR؛ در SSR فقط markup اولیه.
- **Performance:** فقط یک Swiper-bundle import مشترک؛ modules: Autoplay, Pagination, EffectFade, FreeMode.

## ۳. قواعد تطبیق رفتاری

1. تعداد slides یکتا ≠ DOM count بعد از loop؛ کانت‌های جدول = slides اصلی.
2. `slidesPerView` اعشاری (#10: 9.5) مستقیماً به Swiper پاس می‌شود.
3. استوری strip با SPV "auto"؟ نه — #2 SPV عددی 12؛ استوری‌ها slide ثابت 102.2px.
4. `grabCursor` فقط #10.
5. هیچ اسلایدر keyboard/virtual/paracle نباید اضافه شود (شواهد ندارد).
6. gap واقعی بین کارت‌ها: categories 15 · smart 18 · related-580757/118662 3 · related-672837 15 · 487291 22 · blog 17 · amazing 0 (bg کارت خودش فاصله می‌سازد) · brands 0.

## ۴. کانفیگ JSON نهایی

فایل: `configuration/slider-configurations.json` — آرایه ۱۷ آبجکت با همان فیلدها + mapping به کامپوننت‌ها. ماتریس SPV مؤثر در ۱۳ Viewport: `supplemental-extraction/slider-viewport-matrix.json`.
