# LIMITATIONS — محدودیت‌های معماری و داده (فاز ۲)

**میراث فاز ۱ (بدون تغییر) + محدودیت‌های مستند فاز ۲:**

## ۱. از مرحله استخراج (مستند در vimashop-extraction/LIMITATIONS.md)
1. چالش کوکی `_dgjsc` — HTML خام مرجع = صفحه چالش؛ HTML واقعی از DOM/network بازیابی شده.
2. CSSOM/matched-rules کامل استخراج نشده — جبران: ۱۰ فایل CSS ذخیره‌شده + computed ۱۷ عنصر + measurements.
3. Endpoint داده عمومی: **ندارد** (count 0) → منبع داده فقط snapshot.
4. مجوز فونت IRANYekanX تجاری — نیازمند تأیید کارفرما.
5. `desktop-story-item.png` Timeout — مقایسه استوری از fullpage.
6. اعداد performance مرجع sandbox-dependent — فقط الگو، نه benchmark.
7. Rate/کندی سرور مرجع در کپچر تبلت/کامپوننت — همه درخواست‌ها read-only و کنترل‌شده.

## ۲. اضافه‌شده در فاز ۲ (حاصل ممیزی)
1. **فایل‌های ارجاعی مفقود:** `homepage-snapshot-mobile.json`، `navigation.json`، `categories-analysis.json` (C08)، floating JSON (C20)، `sticky-elements.json` (جایگزین‌ها موجود)، پوشه‌های README (7 پوشه). جبران کامل در EXTRACTION_AUDIT §۳.
2. **تعارض‌های داده (۱۲ مورد)** — رأی نهایی در EXTRACTION_AUDIT §۴ (جستجو 16px، radius 15px، تلفن 0211234567، ترتیب bottom-nav DOM، فوتر ۵ ستون…).
3. **Unverified Requirements (۷ مورد):** hover shadow دقیق؛ dark mode کامل؛ autocomplete؛ رفتار کلیک story؛ href hero slides؛ نسبت ستون‌های S08؛ srcset تصاویر.
4. **Composite cards** در snapshot (idx 9/14/21 با چند قیمت) — placement map از cardClass بازسازی شده؛ رندر per-card در Stage D تحقق می‌یابد.
5. **کارت‌های DOM کامل کپچر نشده** (lazy below-fold): counts اسلایدرها از sliders.json (authoritative)؛ تصاویر بعضی کارت‌های below-fold با natural 0×0 — geometry از measurements.
6. **کپچرهای multi-viewport:** sliders.json @1280؛ header analysis @1280؛ measurements @13 viewport — همه با attribution ثبت شدند و crosscheck 1920 انجام شد.
7. **مودال استوری:** فقط geometry؛ پیاده‌سازی فاز ۱ بدون تعامل مودال.
8. **Dark theme:** متغیرهای `#dark` حاضرند اما پالت کامل استخراج نشده → تم light فقط.

## ۳. تصمیم‌های نیازمند کارفرما (به IMPLEMENTATION_HANDOFF §27 نیز ارجاع)
1. تأیید مجوز فونت IRANYekanX (RISK-06).
2. تأیید بازاستفاده تصاویر/لوگو مرجع (RISK-07).
3. تصمیم درباره فعال‌سازی Structured Data محصول.
4. دامنه/canonical نهایی پروژه.
5. متن‌های واقعی (About فوتر «لورم ایپسوم» است) — عیناً حفظ تا ارائه محتوای نهایی.
6. تلفن تماس نهایی (تعارض navigation.json 02144245057 با DOM 0211234567 — رأی فعلی: DOM).
