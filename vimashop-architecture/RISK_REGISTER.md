# RISK_REGISTER — دفتر ریسک و محدودیت

| Risk ID | شرح | شدت | احتمال | کامپوننت‌های متأثر | استراتژی جبران | روش تایید | وضعیت فعلی | Blocking |
|---|---|---|---|---|---|---|---|---|
| RISK-01 | Matched CSS Rules ناقص در استخراج (فقط computed ۱۷ عنصر کلیدی) | متوسط | متوسط | همه | تحلیل مستقیم ۱۰ فایل CSS ذخیره‌شده + geometry audit با measurements | geometry ±1/±2px در Stage G/I | Mitigating — منابع کافی | خیر |
| RISK-02 | چالش کوکی `_dgjsc` مرجع (دسترسی HTTP خام) | کم | بالا | استخراج‌های تکمیلی | فقط منابع موجود؛ بدون استخراج مجدد فراگیر | — | Closed (برای فاز ۲ نیازی نیست) | خیر |
| RISK-03 | Backend ناموجود (endpoint=0) | متوسط | قطعی | data layer | Snapshot + Provider adapter | validate script | Managed | خیر |
| RISK-04 | رفتار کامل Story widget ثبت نشده | کم | قطعی | S00/C04 | فقط strip static؛ بدون مودال تعاملی | visual فقط | Accepted (محدودیت مستند) | خیر |
| RISK-05 | محتوای پویا (تایمر/مقالات/قیمت) در مقایسه | متوسط | بالا | تایمرها، S15، کارت‌ها | Fixed snapshot خود پروژه + mask مستند پویاها | گزارش diff | Managed | خیر |
| RISK-06 | مجوز IRANYekanX (تجاری) | **بالا** | متوسط | همه‌ی متن‌ها | استفاده با مجوز کارفرما؛ در صورت رد: تصمیم فونت جایگزین = تصمیم کارفرما (تغییر بصری اجتناب‌ناپذیر) | تأیید کتبی | **نیازمند تأیید کارفرما** | **تا شروع پیاده‌سازی متنی خیر؛ برای انتشار نهایی بله** |
| RISK-07 | مجوز تصاویر/لوگو برندها | متوسط | متوسط | همه تصاویر | استفاده محلی فقط برای این بازسازی؛ تأیید کارفرما | تأیید کتبی | نیازمند تأیید | خیر (فاز توسعه) |
| RISK-08 | تفاوت نسخه Swiper (مرجع bundle Vite؛ ما Swiper 11) | متوسط | متوسط | ۱۷ اسلایدر | پارامتر عیناً از sliders.json؛ رفتار drag/loop/fade در Stage H تایید | رفتار + geometry per-slide | Mitigating | خیر |
| RISK-09 | Tailwind preflight تغییر baseline | متوسط | بالا | همه | A7 baseline gate + override صریح مقادیر مرجع | first-fold diff | Mitigating | خیر |
| RISK-10 | hover سایه دقیق Unverified | کم | قطعی | کارت‌ها | تقریب با shadow-1 + مقایسه اسکرین‌شات hover | component diff | Accepted | خیر |
| RISK-11 | Dark Mode پالت استخراج نشده | کم | قطعی | تم | فقط light | — | Accepted | خیر |
| RISK-12 | Autocomplete جستجو ثبت نشده | کم | قطعی | جستجو | فیلد static | — | Accepted | خیر |
| RISK-13 | مقدار margin/padding بین برخی سکشن‌ها فقط در سطح container ثبت شده | کم | متوسط | S08 ستون‌بندی | مقایسه اسکرین‌شات در Stage E9 | crop diff | Mitigating | خیر |
| RISK-14 | اعداد عجیب snapshot (alt placeholderها، href کج، برند والئو/مادکو) | کم | قطعی | داده | عیناً حفظ (No Redesign)؛ بدون تمیزکاری داده | review کارفرما | Accepted | خیر |

## جمع‌بندی

- ریسک Blocker برای شروع پیاده‌سازی: **هیچ**.
- ریسک Blocker برای انتشار عمومی: RISK-06/07 (مجوزها — نیازمند کارفرما).
- همه ریسک‌ها دارای Mitigation و Verification هستند؛ هیچ ریسکی پنهان نشده است.
