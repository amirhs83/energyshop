# supplemental-extraction — خروجی‌های مکمل ممیزی فاز ۲

این پوشه فقط شامل **داده‌های Derived از فایل‌های واقعی مرحله ۱** است (بدون استخراج مجدد از سایت مرجع — مطابق قاعده Read-only). هیچ داده ساختگی وجود ندارد.

| فایل | منبع | توضیح |
|---|---|---|
| `stories-dedup.json` | `data/homepage-snapshot.json#stories` | ۱۴ استوری یکتا از ۲۸ رکورد (۱۴ تکرار آلوده حذف شد) — رفع ابهام شمارش استوری |
| `slider-viewport-matrix.json` | `behavior/sliders.json#libraryParams.breakpoints` | slidesPerView مؤثر هر ۱۷ اسلایدر در ۲۲ عرض (۳۶۰…۱۹۲۰) |
| `product-placement-map.json` | `homepage-snapshot.json` + `homepage-inventory.json` + `sliders.json` | نگاشت ۳۰ محصول یکتا به جایگاه per-section با قواعد بازسازی |

## مواردی که بازاستخراج شدنی بود اما انجام نشد (و دلیل)

| مورد | دلیل عدم بازاستخراج | جبران |
|---|---|---|
| مگا-منوی باز (state hover) | نیازمند تعامل زنده با مرجع؛ کپچر قبلی نادرست بود (صفحه آرشیو) | ساختار DOM از `00-header-two.html` + CSS hover |
| hover computed style کارت | نیازمند تعامل زنده | اسکرین‌شات hover + رأی معماری (سایه shadow-1) |
| `desktop-story-item.png` | Timeout انیمیشن در مرحله ۱؛ تکرار با همان ریسک | مقایسه از fullpage |
| snapshot موبایل مستقل (`homepage-snapshot-mobile.json`) | محتوا یکسان با دسکتاپ است (SSR واحد)؛ فایل مفقود اثر داده‌ای ندارد | measurements موبایل + card-analysis موبایل |
| Autocomplete جستجو | نیازمند تایپ (تعامل) | فیلد static |

اگر کارفرما اجازه استخراج مجدد محدود (read-only) بدهد، این موارد در Stage A با اسکریپت‌های `vimashop-extraction/scripts/evals/` قابل تکمیل‌اند.
