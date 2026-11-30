# VIMASHOP ARCHITECTURE — خروجی مرحله دوم

**پروژه:** بازسازی Pixel-Perfect صفحه اصلی `car.vimascript.ir` · **فاز:** ۰۲ — معماری مهندسی و نقشه اجرایی · **تاریخ:** 2026-11-30

## شروع سریع

1. **ایجنت پیاده‌سازی:** `IMPLEMENTATION_HANDOFF.md` را بخوان، سپس `IMPLEMENTATION_BLUEPRINT.md` را Stage A→J اجرا کن.
2. **هر عدد:** با `traceability/evidence-map.json` به فایل استخراج trace می‌شود.
3. **مبنا بدون تغییر:** `vimashop-extraction/` (فقط-خواندنی).

## نقشه سند

| گروه | فایل‌ها |
|---|---|
| گزارش‌ها | ARCHITECTURE_REPORT · VALIDATION_REPORT · EXTRACTION_AUDIT |
| تصمیم‌ها | TECH_STACK_DECISION |
| معماری | HOMEPAGE · COMPONENT · DESIGN_SYSTEM · PRODUCT_CARD · HEADER · SLIDER · RESPONSIVE · ASSET · DATA · INTERACTION · SEO · PERFORMANCE |
| اجرا | IMPLEMENTATION_BLUEPRINT (Stage A–J) · IMPLEMENTATION_HANDOFF |
| ریسک | RISK_REGISTER (۱۴) · LIMITATIONS |
| تست | TESTING_STRATEGY · VISUAL_REGRESSION_PLAN + testing/ (۴ ماتریس) |
| قراردادها | component-contracts/ (۴) · configuration/ (۵) · data-contracts/ (۶) · traceability/ (۴) |
| مکمل | supplemental-extraction/ (۳ فایل derived + README) |
| مانیفست | architecture-manifest.json |

## اعداد کلیدی (همه Extracted)

۲۰ بلوک صفحه (H01+H02+S00…S16+فوتر) · ۲۰ کامپوننت C01–C20 · ۱۷ اسلایدر Swiper · ۷ کارت محصول · ۳۰ محصول یکتا · ۱۴ استوری یکتا · ۸۸ asset · ۲۲ فونت · ۴۹ اسکرین‌شات · ۱۳ Viewport · breakpoint سوییچ 768px · ارتفاع 6725px @1920 و 10035px @390 · کانتینر 1450/12px (27.2px در تبلت) · هدر 187.7px @1920 (غیر-sticky) · فوتر ۵ ستونه 529.8px.

## وضعیت

**READY WITH DOCUMENTED LIMITATIONS** — هیچ blocker پیاده‌سازی وجود ندارد؛ مجوز فونت/تصاویر و ۷ مورد Unverified مستند شده‌اند (`RISK_REGISTER.md`، `LIMITATIONS.md`).

## اصل پروژه

**Preserve the Design. Improve the Engineering. Never Redesign the Reference.**
No Guesswork · No Redesign · No Visual Simplification · No Fake Data · No Unverified Implementation · Engineering Excellence · Complete Visual Fidelity.
