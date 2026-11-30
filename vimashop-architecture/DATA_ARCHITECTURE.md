# DATA_ARCHITECTURE — معماری داده و آمادگی Backend

**مبنا:** `data/homepage-snapshot.json` (منبع اصلی) · `data/api-endpoints.json` (count:0) · `data/network-manifest.json` (۱۵۲ request، بدون XHR/fetch).
**اصل:** داده از Snapshot واقعی؛ Backend/API/DB/Auth/Cart/پرداخت/قیمت فرضی ساخته نمی‌شود (MASTER PROMPT §16).

## ۱. خط لوله داده

```text
[مرحله فعلی]  snapshots/*.json → DataProvider → NormalizedModels (TS) → UI Components
[آینده]       Backend API     → API Adapter → همان Models        → همان Components
```

- Provider تنها نقطه تعویض منبع داده است؛ کامپوننت‌ها هرگز snapshot خام نمی‌خوانند.
- Server Components داده را در build-time از snapshot می‌خوانند (بدون API runtime).

## ۲. ساختار پوشه

```text
src/data/
├── snapshots/homepage-snapshot.json   ← کپی مستقیم مرحله ۱ (بدون تغییر)
├── snapshots/categories.json
├── snapshots/banners.json
├── snapshots/stories-dedup.json       ← ۱۴ استوری یکتا (derived، مستند)
├── snapshots/placement-map.json       ← جایگاه per-section (derived)
├── providers/homepage-provider.ts     ← نقطه اتصال Backend آینده
├── adapters/                          ← (فقط قرارداد؛ پیاده‌سازی آینده)
└── schemas/*.ts                       ← تایپ‌ها + runtime validation سبک
```

## ۳. مدل‌های داده (فیلدهای واقعی استخراج‌شده)

### Product (از homepage-snapshot.json — ۳۰ رکورد، ۸ فیلد ثابت)

| فیلد | نوع | Required | منبع | Validation |
|---|---|---|---|---|
| title | string | ✓ | DOM h3.product-title | غیر خالی |
| url | string | ✓ | DOM href | https URL (یک استثنا: Kangaroo Plus → `?latest=1`) |
| image | string | ✓ | DOM img src | URL webp |
| imageNatural | `{w,h}` | ✓ | naturalWidth | اعداد |
| prices | `{cls,text}[]` | ✓ | DOM price nodes | ≥1؛ text قیمت لاتین-کاما یا «استعلام موجودی» |
| discountText | string\|null | ✓ | DOM badge | "3"…"20" یا "محصول ویژه" یا null |
| availabilityText | string\|null | ✓ | DOM | همیشه null در snapshot |
| cardClass | string | ✓ | DOM class | از مجموعه ثبت‌شده |

فیلدهای داخلی Front-End (تفکیک‌شده از داده واقعی، prefix `_`): `_section`, `_slot`, `_variant` — از placement-map.

### Category (data/categories.json — ۱۰ رکورد)

| فیلد | نوع | توضیح |
|---|---|---|
| text | string | نام فارسی (۱۰ نام واقعی، ترتیب حفظ) |
| src | string | تصویر |
| href | string | `products?cat=<encoded slug>` |
| cls | string | swiper-slide classes |

### Banner (data/banners.json — ۶ رکورد)

| فیلد | نوع | توضیح |
|---|---|---|
| src | string | تصویر |
| natural / rendered | `{w,h}` | ابعاد |
| alt | string | واقعی (شامل placeholder alt مثل «48676786786») |
| parentHref | string\|null | ۴ از ۶ = null |

+ Brand: ۱۲ رکورد `{src, alt, natural, rendered{h:70}, href}`.
+ Story: ۱۴ یکتا `{text, src, href:null}` (بعد Dedupe).
+ BlogArticle: ۹ رکورد `{text, img, href}` (blogs[0] = هدر سکشن).
+ NavigationItem: از behavior/navigation.json + DOM (دسته‌بندی ها + ul.nav + popular-search).
+ HomepageSection: از homepage-inventory.json (۳۵ entry: tag/id/classes/selector/visible/rect/position/zIndex/childCount/textPreview).
+ CarouselConfiguration: از sliders.json.
+ ContactInformation: تلفن `0211234567` + آدرس فوتر «ارومیه خیابان رسالت مجتمع عرشیا واحد 119 اداری» + ساعت کاری.
+ ThemeConfiguration: فقط light (`body#light`) — dark Unverified.

### Placement Map (نگاشت ۳۰ محصول به سکشن‌ها)

منبع: `cardClass` + inventory + sliders counts. خروجی: `supplemental-extraction/product-placement-map.json` — برای هر سکشن: فهرست product-indexها به ترتیب واقعی.

## ۴. قراردادهای Schema

JSON Schema کامل: `data-contracts/` (product / category / banner / brand / navigation / homepage). هر schema:
- `required` فیلدهای واقعی؛ `additionalProperties:false` برای فیلدهای snapshot؛ فیلدهای `_` داخلی جدا در `x-internal`.

## ۵. Validation Rules اجرایی

1. قیمت: `/^\d{1,3}(,\d{3})*$/` یا متن دقیق «استعلام موجودی».
2. discountText: `/^\d{1,2}$/` یا «محصول ویژه» یا null.
3. شمارش: products=30، categories=10، banners=6، brands=12، stories=14 (dedup)، blogs=9، sliders=17، nav sections=20.
4. تصویر: URL باید در asset-map موجود باشد (fallback ممنوع).
5. اسکریپت اعتبارسنجی: `scripts/validate-data.ts` (Stage A) — count + schema + asset coverage.

## ۶. Backend Readiness (قرارداد آینده — پیاده‌سازی نمی‌شود)

- Adapter interface:
```ts
interface HomepageDataSource {
  getHomepage(): Promise<HomepageDocument>;   // همان Models
}
```
- دو پیاده‌سازی آینده ممکن: `SnapshotDataSource` (فعلی) و `ApiDataSource` (Backend واقعی — endpoint نامعلوم، UNAVAILABLE).
- هیچ فرضی درباره شکل API Backend مرجع وجود ندارد.

## ۷. قوانین ممنوع (تکرار دستور پروژه)

- ایجاد Backend واقعی/API ساختگی معرفی‌شده به‌عنوان واقعی/DB/Auth/Order/Payment ممنوع.
- قیمت/موجودی فرضی ممنوع؛ همه قیمت‌ها عیناً از snapshot.
- فیلد فرضی به‌عنوان فیلد Backend واقعی معرفی نمی‌شود.
