# ARCHITECTURE_REPORT — گزارش جامع فارسی پایان مرحله دوم

**پروژه:** بازسازی Pixel-Perfect صفحه اصلی ویماشاپ (`https://car.vimascript.ir/`) · **ورودی:** مجموعه استخراج مرحله اول (`vimashop-extraction/` — ۳۰۵ فایل) · **خروجی:** `vimashop-architecture/` (۵۱ فایل)

---

## ۱. خلاصه بررسی خروجی‌های مرحله اول

تمام فایل‌های الزامی MASTER PROMPT §05 بررسی شدند (به‌صورت سیستماتیک با ۵ ایجنت ممیزی موازی + ۲ اسکریپت تولید داده). نتیجه تطبیق اعداد: ۱۰ مورد از ۱۰ مورد اعلامی موجود است؛ شمارش واقعی فایل‌ها ۳۰۵ به‌جای ۲۶۵ است (تفاوت در باینری‌ها). تایید دیسک Assetها: ۰ مفقود، ۰ اضافی، ۵/۵ spot-check با SHA-256 مطابق.

## ۲. اختلاف‌های شناسایی‌شده در اطلاعات استخراج

**۱۲ تعارض + ۸ ارجاع مفقود + ۱۲ نکته کیفیت داده** شناسایی شد؛ مهم‌ترین‌ها:

- فایل‌های مفقود ارجاع‌شده: `homepage-snapshot-mobile.json`، `navigation.json`، `categories-analysis.json`، floating JSON، `sticky-elements.json` (جایگزین‌ها موجود)، ۷ پوشه README.
- تعارض‌های کلیدی با رأی نهایی: fontSize جستجو (16px)، radius جستجو (15px)، تلفن (0211234567 — DOM)، ترتیب bottom-nav (DOM)، فوتر (۵ ستونه، نه ۴)، active خانه در bottom-nav، شمارش استوری (۱۴ یکتا؛ ۲۸ آرتیفکت؛ ۸ کارت مودال)، gapهای منفی sliders.json (آرتیفکت RTL)، ابعاد هدر دو regime (@1280 در برابر @1920 — هر دو درست).
- آرتیفکت‌های snapshot: ۳ کارت ترکیبی چندقیمتی، آلودگی متن استوری‌های ۱۴–۲۷، تکرار مقاله وبلاگ، href کج Kangaroo Plus، برند والئو/مادکو — همه عیناً مستند و حفظ‌شده (No Redesign).

## ۳. نتیجه رفع اختلاف‌ها

همه در `EXTRACTION_AUDIT.md` §۲–§۴ با رأی Source-of-Truth مستند شدند؛ ۳ فایل مکمل (Dedupe استوری، ماتریس SPV، placement map) به‌صورت derived تولید شد. ۷ مورد Unverified (hover سایه، dark mode، autocomplete، story modal، hero href، ستون‌بندی S08، srcset) به‌عنوان محدودیت ثبت — هیچ‌کدام blocker نیست.

## ۴. تکنولوژی انتخاب‌شده و دلیل

**Next.js 16 + TypeScript 5 + Tailwind CSS 4 (token-based) + Swiper 11 + RemixIcon + IRANYekanX.**
دلیل: موجودی Workspace (بازنویسی ممنوع)، SSR برای SEO فروشگاهی، پشتیبانی کامل پارامترهای ۱۷ اسلایدر مرجع (loop/fade/SPV اعشاری/breakpoints)، حفظ فونت و آیکون اصلی با فایل‌های استخراج‌شده، و کنترل کامل خروجی بصری بدون تقلید Bootstrap. جایگزین‌ها (Vue+Vite، Embla، Bootstrap) و ریسک‌های کنترل‌شده (preflight) در `TECH_STACK_DECISION.md` مستند است.

## ۵. معماری کلی پروژه

سه لایه: **Data** (snapshot → provider → models) / **Presentational** (کامپوننت‌های data-driven با کلاس‌های مرجع) / **Shell** (header/footer/floating). Client components فقط برای تعامل (Swiper، تایمر، dropdown). شکل کامل: `COMPONENT_ARCHITECTURE.md`.

## ۶. معماری کامپوننت‌ها

C01–C20 با قرارداد کامل (ورودی/خروجی/state/وابستگی/ریسپانسیو/تست): `component-map.json`. ۵ کامپوننت مشترک فقط با اثبات عدم تغییر DOM (SwiperSlider، CountdownTimer، PriceBlock، DiscountBadge، SectionHeader). سکشن‌های تکراری (amazing×3، columns×2، grid×2، بنرها) از کامپوننت مشترک با config/داده مستقل.

## ۷. معماری هفت نوع کارت محصول

V1 Amazing (165.2×358 r20، bg inline، badge نارنجی r12/4) · V2 Smart (396.7→1426، تصویر 100 r15، عنوان 15/700) · V3 Related (225.2×292 @1920، تصویر 130 r15، عنوان 13/500/21.6 maxH46) · V4 Single (273.2×390 r30، عنوان center، badge «محصول ویژه») · V5 Story (400×72، دایره 102.2 با رینگ) · V6 SmList (483.3×301.7، قیمت 16/900 آبی) · V7 Column (355.5×132 افقی، تصویر راست 65 r15). هر واریانت لایه بصری مستقل؛ داده مشترک با ۸ فیلد واقعی snapshot.

## ۸. معماری تمام اسلایدرها

۱۷ instance با پارامتر عیناً (globals: speed300/freeMode/autoplay without disableOnInteraction؛ هیرو fade+loop+pagination؛ SPV اعشاری 9.5 در 487291؛ grabCursor فقط همان؛ breakpoints دقیق تا 120/1300px): `slider-configurations.json` + ماتریس مؤثر ۱۷×۲۲ عرض.

## ۹. معماری Layout

کانتینر 1450/12 با regime تبلت 27.2px و cap@1600؛ ۴ full-bleed؛ margin سکشن‌ها 25/20/35 واقعی؛ فوتر inner 1426 با mt30/mb15. ترتیب ۲۰ بلوک با y/h واقعی @1920 و معادل @390: `section-map.json`.

## ۱۰. معماری ریسپانسیو

سوییچ اصلی 767→768 (هدر/ناوبری/padding)، Bootstrap grid 576/992/1200/1400، ماتریس کامل ۱۳ Viewport (ارتفاع صفحه/هدر/ستون‌ها/ابعاد کارت‌ها) در `responsive-matrix.json`. موبایل ساختار مستقل (bottom-nav، کارت‌های full-bleed، فوتر 1391.8px).

## ۱۱. سیستم طراحی

رنگ‌ها: فقط Active-Use از ۷۳۵ مقدار (۱۲ توکن core + component tokens)؛ primary `rgb(0,96,255)`، secondary `rgb(248,162,3)`. تایپوگرافی: IRANYekanX ۵ وزن فایل‌محور، مقیاس واقعی ۱۴/۱۳/۱۲/۱۱px، lts-05. فاصله‌گذاری بدون شبکه تحمیلی با حفظ مقادیر اعشاری. radius/shadow/z-index کامل. انیمیشن‌های شناور مستند.

## ۱۲. معماری داده‌ها

Snapshot واقعی به‌عنوان تنها منبع؛ provider/adapter آماده Backend آینده؛ ۶ JSON Schema با فیلدهای عیناً snapshot؛ validate script با counts اجباری (30/10/6/12/14/9/15/17/20).

## ۱۳. آمادگی اتصال Backend آینده

`SnapshotDataSource` → `ApiDataSource` بدون تغییر کامپوننت‌ها؛ هیچ فرضی درباره API مرجع (endpoint=0، UNAVAILABLE). Auth/Cart/Order فقط قرارداد، بدون پیاده‌سازی.

## ۱۴. معماری تست

۴ لایه (Visual Regression / Geometry / Interaction / Data Integrity) با preconditions یکسان‌سازی (browser/viewport/DPR/font/slider-freeze/timer-mask) و ۴ ماتریس JSON + آستانه‌ها (±1px ثابت‌ها، ±2px فرعی‌ها، صفر overflow/console).

## ۱۵. معیارهای تطابق بصری

دقیق: رنگ/فونت/تعداد ستون و اسلاید/ترتیب/visibility؛ تصاویر منبع اصلی یکسان؛ mask فقط پویاها با مستندسازی؛ pixel-diff فقط اطلاع‌رسانی.

## ۱۶. نقشه اجرایی پیاده‌سازی

Stage A (بنیان: assets/fonts/tokens/container/Swiper/data) → B (هدرها/ناوبری) → C (فولد اول) → D (سیستم کارت‌ها) → E (S00–S16 به ترتیب) → F (فوتر/شناور) → G (ریسپانسیو ۱۳ VP + ۳۰ عرض) → H (تعاملات I01–I08) → I (Visual Regression) → J (QA) — هر Stage با ورودی/پذیرش/ریسک: `IMPLEMENTATION_BLUEPRINT.md`.

## ۱۷. ریسک‌ها

۱۴ ریسک ثبت شد؛ Blocker پیاده‌سازی: هیچ. Blocker انتشار: RISK-06/07 (مجوز فونت و تصاویر — کارفرما).

## ۱۸. محدودیت‌ها

۷ Unverified Requirement + فایل‌های مفقود ارجاعی + آرتیفکت‌های snapshot — همه با جبران (`LIMITATIONS.md`).

## ۱۹. فایل‌های تولیدشده (۵۱)

23 MD روت + manifest + 4 component-contracts + 5 configuration + 6 data-contracts + 4 traceability (۳ فایل تولید خودکار از manifestهای واقعی) + 4 testing + 5 supplemental-extraction (شامل README سیاست derivation). فایل خالی/ساختگی: صفر. فایل حذف‌شده از ساختار پیشنهادی: صفر (همه کاربرد داشتند).

## ۲۰. وضعیت آمادگی برای مرحله سوم

**READY WITH DOCUMENTED LIMITATIONS** — با مطالعه `IMPLEMENTATION_HANDOFF.md` و اجرای `IMPLEMENTATION_BLUEPRINT.md`، پیاده‌سازی بدون حدس آغاز می‌شود.
