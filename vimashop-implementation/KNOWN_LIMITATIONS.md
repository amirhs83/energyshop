# KNOWN_LIMITATIONS — VimaShop Stage 3 (میراث فاز ۱/۲ + محدودیت‌های فاز ۳)

## ۱. میراث مراحل قبل (بدون تغییر)

1. مجوز فونت IRANYekanX و تصاویر/لوگوهای مرجع — **نیازمند تأیید کارفرما برای انتشار عمومی** (RISK-06/07). استفاده محلی/آزمایشی.
2. متن About فوتر «لورم ایپسوم» عیناً از مرجع حفظ شد (تصمیم کارفرما لازم).
3. تلفن تماس: `0211234567` مطابق رأی ممیزی DOM (تعارض navigation.json رد شد).
4. Dark Mode: فقط آیکون + state light (پالت تاریک استخراج نشده — Unverified).
5. مودال استوری: رفتار تعاملی Unverified → فقط دایره‌های S00 پیاده شد.

## ۲. محدودیت‌های جدید فاز ۳

| ID | محدودیت | جبران / وضعیت |
|---|---|---|
| L3-01 | **یک asset rate-limited:** `file.1736800164.56400.webp` (کمپرسور هوا گالف 5420 — tile در S07) به‌دلیل چالش کوکی مرجع قابل دانلود نشد | src به URL مطلق مرجع اشاره می‌کند (مرورگر کاربر از CDN مرجع می‌خواند — read-only). هیچ تصویر جایگزین ساخته نشد |
| L3-02 | **Production Build اجرا نشد** — محیط سندباکس فقط dev server (پورت 3000) را مجاز می‌داند | tsc + eslint + runtime browser validation انجام شد؛ build در محیط release قابل اجراست (`bun run build`) |
| L3-03 | **CSS های استخراجی به‌صورت vendor گنجانده شدند** (bootstrap-bundle + app-main + ۵ chunk) با دو تبدیل مستندشده: (a) rewrite `/build/assets/*` → `/fonts/*`، (b) حذف attribute selectors `[data-v-*]` از ۴ chunk اسکوپ Vue | مسیر: `src/styles/vendor/*.css` با هدر مستند؛ cascade دقیقاً به ترتیب stylesheet-manifest.json |
| L3-04 | **Tailwind فقط به‌صورت theme+utilities بدون preflight** import می‌شود تا Bootstrap reboot مرجع دست‌نخورده بماند | مطابق §09 مستر پرامپت (کنترل Reset) |
| L3-05 | **دو css chunk استفاده‌نشده** (jalalidatepicker، simplebar، useToastify) import نشدند — در صفحه اصلی هیچ کامپوننت مرتبطی وجود ندارد | کاهش حجم؛ در صورت نیاز آینده قابل افزودن |
| L3-06 | **محتوای دینامیک مرجع:** برخی لیست‌ها (پیشنهادات لحظه‌ای، شگفت‌انگیز، محبوب‌ترین‌ها) در مرجع live shuffle می‌شوند | پیاده‌سازی از snapshot DOM استخراجی (authoritative)؛ در اسکرین‌شات‌ها ترتیب ممکن است متفاوت دیده شود |
| L3-07 | **فونت Inter var (PrimeVue)** در bootstrap-bundle تعریف شده اما فایلش استخراج نشده — 404 بی‌صدا برای کامپوننت‌های استفاده‌نشده | هیچ رندر بصری صفحه اصلی وابسته به آن نیست |
| L3-08 | **Safe-area bottom nav:** مرجع `env(safe-area-inset-bottom)` ندارد؛ بازسازی هم عیناً بدون آن (یادداشت accessibility) | documented در HEADER_ARCHITECTURE §4 |
| L3-09 | **ارتفاع فوتر live مرجع 504.8** در برابر evidence استخراجی 529.8 | پیاده‌سازی = evidence استخراجی (529.8)؛ اختلاف از متن About پویا |

## ۳. موارد نیازمند تصمیم کارفرما (به IMPLEMENTATION_HANDOFF §18 ارجاع)

1. مجوز انتشار فونت/تصاویر
2. متن واقعی About فوتر
3. دامنه/canonical نهایی (robots: noindex تا زمان اعلام)
4. Structured Data محصول (فعلاً غیرفعال)
5. تلفن نهایی تماس
6. فعال‌سازی Dark Mode کامل
