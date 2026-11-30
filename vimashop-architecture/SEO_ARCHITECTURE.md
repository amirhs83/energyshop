# SEO_ARCHITECTURE — معماری SEO و Semantic

**اصل:** آماده‌سازی برای فروشگاه واقعی آینده؛ بدون Structured Data ساختگی و بدون قیمت/امتیاز غیرواقعی (MASTER PROMPT §23). Semantic نباید هندسه را تغییر دهد.

## ۱. ساختار Semantic

| لایه | عنصر | مطابق مرجع |
|---|---|---|
| html | `lang="fa" dir="rtl"` | مرجع `lang=fa dir=ltr` + RTL از CSS — تصمیم: dir=rtl (handoff توصیه)؛ رفتار بصری با rtl-analysis سنجیده می‌شود |
| body | کلاس `light` | مرجع `body#light` |
| header | `<header class="header-two">` | شامل بنر کمپین + هدر |
| nav اصلی | `<nav aria-label="ناوبری اصلی">` | منوی ردیف پایین + vertical-menu |
| main | `<main class="page-content">` | ۱۷ سکشن |
| footer | `<footer class="ft-footer">` | مطابق مرجع |
| sectionها | `<section aria-labelledby=…>` | سکشن‌های S00–S16 |

## ۲. Heading Hierarchy

- `h1`: نام فروشگاه (فقط یک بار — لوگو/عنوان؛ بصری مطابق مرجع که h1 قابل مشاهده ندارد → sr-only).
- `h2`: عنوان هر سکشن (محصولات تخفیف دار، محصولات ویژه، پرفروش ترین محصولات، محبوب ترین محصولات، پربازدید ترین محصولات، لوازم مکانیکی، هدلایت، روغن موتور، مقالات تصادفی، برند ها…).
- `h3`: عنوان کارت محصول (مطابق DOM مرجع `h3.product-title`).
- مرجع h1/h2 را display:none رندر کرده (40px/500) — بازسازی همان ظاهر با sr-only/مخفی بصری.

## ۳. Metadata

| فیلد | مقدار |
|---|---|
| title | «فروشگاه اینترنتی ویماشاپ» (عیناً از مرجع — TECHNOLOGY_REPORT.json) |
| description | از متن about فوتر مرجع (لورم ایپسوم — عیناً؛ تا محتوای واقعی کارفرما) |
| lang | fa |
| charset | utf-8 |
| viewport | width=device-width, initial-scale=1 |

- Canonical: به دامنه مرجع نگاشت نمی‌شود (ممنوع)؛ placeholder برای دامنه آینده.
- OpenGraph: تگ‌ها آماده با مقادیر واقعی موجود (title/logo)؛ بقیه بعد از تأیید کارفرما.
- robots.txt موجود پروژه حفظ.

## ۴. دسترس‌پذیری

- لینک‌ها با متن معنادار (همه عنوان‌ها واقعی هستند).
- تصاویر: alt عیناً از snapshot (شامل altهای placeholder واقعی مثل «48676786786» — عیناً حفظ می‌شود؛ جایگزینی = Redesign ممنوع).
- منو/فوتر: landmarkها + aria-label.
- جستجو: label sr-only + type=search.
- تایمر: `aria-live="off"` (غیرمهم)؛ عدد با `dir=ltr`.
- کنتراست: بدون تغییر رنگ مرجع — گزارش access نمیشود؛ فقط ساختار.

## ۵. Structured Data Readiness (بدون تولید داده ساختگی)

- `Organization`: آماده با نام/لوگو واقعی؛ فعال‌سازی بعد از تأیید دامنه.
- `Product`: اسکیمای آماده اما **فعال نمی‌شود** (قیمت snapshot واقعی است اما انتشار عمومی نیازمند تصمیم کارفرما).
- `WebSite` + `SearchAction`: آماده با placeholder دامنه.
- BreadcrumbList: صفحه اصلی تک‌لایه — مورد نیاز نیست.

## ۶. Server Rendering

- Next.js App Router SSR — HTML کامل اولیه (همان الگوی مرجع: داده server-side در HTML، تعامل client).
- Navigation crawlable: همه لینک‌ها `<a href>` واقعی (بدون onClick-only).
- Internal links: محصولات → URL واقعی snapshot؛ دسته‌ها → `?cat=`؛ برندها → `/brand/…`؛ ترتیب لینک‌ها = DOM مرجع.

## ۷. ممنوع

- Structured Data ساختگی، قیمت/امتیاز غیرواقعی، canonical فرضی به دامنه مرجع، تعیین اطلاعات تجاری نهایی بدون کارفرما.
