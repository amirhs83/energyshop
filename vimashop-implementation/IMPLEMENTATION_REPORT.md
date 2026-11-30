# گزارش پیاده‌سازی — مرحله سوم VimaShop (Front-End کامل)

**تاریخ:** 2026-11-30 · **مرجع:** https://car.vimascript.ir/ · **نتیجه نهایی:** `IMPLEMENTATION COMPLETE WITH DOCUMENTED LIMITATIONS — READY FOR ADVANCED VISUAL QA`

---

## ۱. خلاصه اجرایی

صفحه اصلی فروشگاه مرجع به‌صورت کامل، واقعی و قابل اجرا بازسازی شد. همه ۱۷ سکشن، هر ۷ واریانت کارت محصول، ۱۳ اسلایدر + ۲ اسلایدر پنل جستجو، هدر دسکتاپ و موبایل، فوتر پنج‌ستونه، عناصر شناور و ناوبری پایین موبایل با داده‌های واقعی استخراج‌شده پیاده‌سازی و در مرورگر اعتبارسنجی شدند. ساختار DOM دقیقاً مطابق DOM مرجع بازسازی شده و CSS استخراج‌شده مرجع (فاز ۱) با ترتیب cascade واقعی استفاده شده است؛ نتیجه: **انطباق هندسی 0px در ۲۴ عنصر اندازه‌گیری‌شده و Δ≤0.5px در position/height هر ۱۷ سکشن** نسبت به `section-map.json` و مقایسه زنده با سایت مرجع.

**اصل حاکم در کل فاز:** «Rebuild the Reference. Do Not Redesign It.» — هیچ سکشنی حذف/اضافه نشد، هیچ داده ساختگی تولید نشد، هیچ رنگ/فونت/انیمیشن جدید تحمیل نشد.

## ۲. تکنولوژی‌های نهایی

- Next.js 16 (App Router) + React 19 + TypeScript 5 (strict)
- CSS: استخراج دقیق از مرجع (Bootstrap 5 bundle + app-main + ۵ chunk) در `src/styles/vendor/` به ترتیب `stylesheet-manifest.json`؛ Tailwind 4 فقط theme/utilities **بدون preflight** (برای حفظ reboot مرجع)
- Swiper 11.2.10 · RemixIcon 4.9.1 (فونت محلی) · IRANYekanX محلی (woff2/woff، وزن‌های 300/400/500/700/900)

## ۳. مسیر پروژه و اجرا

- مسیر: `/home/z/my-project` (مسیر واقعی Workspace)
- اجرا: `bun run dev` → **HTTP 200** روی پورت 3000 (مسیر Preview: پنل Preview همین محیط)
- فایل‌های کلیدی: `src/app/page.tsx` (shell دقیق مرجع)، `src/data/homepage.ts` (provider)، `src/config/sliders.ts` (۱۳ config)، `src/types/models.ts`

## ۴. سکشن‌های پیاده‌سازی‌شده (۱۷/۱۷)

S00 استوری‌ها (۱۴ یکتا) · S01 هیرو fade + پیشنهادات لحظه‌ای (V6) · S02 دو بنر · S03 شگفت‌انگیز۱ (۱۰ اسلاید، bg واقعی `rgb(232,236,240)`) · S04 دسته‌بندی‌ها (۱۰) · S05 گرید «روغن موتور» (۸) · S06 بنر تک · S07 محصولات هوشمند (۴ گروه × ۴ tile) · S08 لحظه‌ای تایمردار (۱۲، rp-*) · S09 ستون‌ها۱ (۱۲) · S10 شگفت‌انگیز۲ (۸، bg `rgb(245,234,215)`) · S11 تک‌محصولی «لوازم مکانیکی» (۹) · S12 ستون‌ها۲ (۱۲) · S13 شگفت‌انگیز۳ (۱۰، bg `rgb(205,225,255)`) · S14 گرید «هدلایت» (۷) · S15 وبلاگ (۱۲ با meta نویسنده/تاریخ/دسته) · S16 برندها (۱۲)

## ۵. کامپوننت‌ها (۲۰/۲۰ C01..C20)

هدر: CampaignBanner (دسکتاپ/موبایل) · DesktopHeader (logo، search 605.6×50، آرشیو محصولات، آیکون‌ها + cart badge 0، VerticalMenu مگا سه‌سطحی، nav اصلی، تماس dir=ltr) · MobileHeader (hamburger 40×40 + dropdown 160×257.5، search 366×42) · SearchBox (پنل پربازدیدها + جستجوهای داغ)
کارت‌ها: V1 Amazing · V2 Smart · V3 Related · V4 Single (+badge «محصول ویژه») · V5 StoryBar · V6 SmList · V7 Column
فوتر: ft-footer کامل (toprow + ۵ ستون 3/2/2/2/3 + خبرنامه + ۳ مجوز + ۴ social + copyright)
شناور: FloatingSupportButton (58/55px + pill پیام با CSS استخراجی) · MobileBottomNavigation (۵ آیتم، خانه active)

## ۶. وضعیت هفت کارت محصول

| Variant | هندسه مرجع (زنده @1920) | پیاده‌سازی | اختلاف |
|---|---|---|---|
| V1 | 193×326 | 193×326 | 0px |
| V2 | 463.3×549.7 (tile 205.7×207.6) | یکسان | 0px |
| V3 | 225.2×292 | یکسان | 0px |
| V4 | 273.2×390 (thumb 241.2×210) | یکسان | 0px |
| V5 | ring 82×82 | یکسان | 0px |
| V6 | 483.3×301.7 | یکسان | 0px |
| V7 | 355.5×132 (img 65×65) | یکسان | 0px |

حالت‌ها: normal / discounted (badge درصد) / «استعلام موجودی» / long-title (maxH46/55) / hover / special badge — همه پیاده شدند.

## ۷. وضعیت اسلایدرها

۱۳ instance فعال با config دقیق (loop/autoplay/spaceBetween/breakpoints از slider-configurations.json): stories 3000ms، hero 7000ms fade+pagination، amazing×3 15000ms loop، categories 10000ms دینامیک، grid×2 8000ms با bullets خارجی، smart 8000ms، timed 9.5-per-view، single 8000ms + دکمه‌ها، blog 8000ms، brands 10000ms + ۲ اسلایدر مخفی جستجو 3000ms. SLD-03 (مودال استوری) طبق شواهد، SKIP مستند.

## ۸/۹/۱۰/۱۱. هدر/فوتر/دسکتاپ/تبلت/موبایل

- هدر دسکتاپ: 121px دقیق (middle 75 + bottom 46) — non-sticky ✓
- هدر موبایل: مستقل، dropdown نه drawer ✓ — اندازه باز شدن 160×257.5 دقیق
- فوتر: inner 1426 دقیق، ساختار DOM عین 99-footer.html، sticky-footer با flex `.page-wrapper`
- دسکتاپ: ۵ viewport بررسی — ارتفاع کل در 1440/1366/1280 **دقیقاً برابر مرجع** (0px)
- تبلت: ۸۱۱۵/۸۱۲۹ در برابر ۸۰۷۷/۸۰۹۱ (Δ+38 ≈ 0.47٪)
- موبایل: ۱۰۰۲۲ در برابر ۱۰۰۳۵ (Δ−13)؛ bottom-nav و safe-area مطابق مرجع

## ۱۲. منابع گرافیکی

۸۱ asset مپ‌شده + ~۲۰ تصویر product/blog/story که DOM سکشن‌ها ارجاع می‌دادند و در فاز ۱ کپچر نشده بودند (با cookie-jar دانلود شد). فونت‌ها ۲۶ فایل محلی. ۱ asset rate-limited شد (L3-01 — URL مطلق مرجع، بدون جایگزینی تصویر).

## ۱۳. سیستم طراحی

رنگ‌ها/تایپوگرافی/radius/shadow/z-index/انیمیشن‌ها عیناً از CSS استخراجی + `design-tokens.json`. Body `rgb(242,245,252)` با سلکتور `body#light` (specificity برابر مرجع). base 14px با wrapper `.page-wrapper` (keystone انطباق). قیمت‌ها با `ss01` فارسی رندر می‌شوند — عیناً رفتار مرجع.

## ۱۴. تعاملات

I01 منوی موبایل ✓ (هندسه دقیق) · I02 hover کارت ✓ · I03 autoplay ✓ · I04 آرشیو ✓ · I05 non-sticky ✓ · I06 دارک‌مود static (محدودیت مستند) · I07 drag/swipe ✓ · I08 تایمر زنده ✓ · پنل جستجو ✓ · مگا منو سه‌سطحی ✓ · prev/next ✓ · پنل پشتیبانی ✓ · bullets خارجی ✓

## ۱۵–۱۸. TypeScript / ESLint / Build / تست خودکار

- `bunx tsc --noEmit`: **PASSED (exit 0)** — بدون `@ts-ignore`
- `bun run lint`: **PASSED** — صفر خطا/هشدار
- Production Build: NOT RUN (محدودیت سندباکس — L3-02؛ در محیط release قابل اجراست)
- Runtime: صفر console error، صفر hydration error، صفر broken image، صفر horizontal overflow در ۱۳ viewport

## ۱۹/۲۰. مقایسه بصری و اختلاف‌های باقی‌مانده

مقایسه هندسه زنده عنصر‌به‌عنصر (24/24 دقیق) + position/height ۱۷ سکشن (Δ≤0.5px) + ارتفاع کل ۱۳ viewport (±38px max) انجام شد. Pixel-diff کامل NOT RUN (فاز ۴ — ISS-05). فهرست کامل: `REMAINING_ISSUES.md` (۷ مورد، هیچ Blocker).

## ۲۱. مشکلات شناسایی و اصلاح‌شده

1. wrapper `.header-two` → اصلاح 53px ارتفاع هدر و اندازه search/logo/helpers
2. حذف `[data-v-*]` از ۴ chunk → فعال‌سازی استایل فوتر/rp/brands/ساپورت
3. `line-height` نسبی 1.5 → انطباق دقیق ارتفاع کارت‌ها (326→292 در V3)
4. wrapperهای `#app/.page-wrapper/.page-content` → base 14px مرجع
5. V3 rating فقط در footer (بدون تکرار) · V2 title بدون لینک
6. ۸ asset خراب (چالش کوکی) دانلود مجدد شد
7. footer container مطابق مرجع (1426)

## ۲۲–۲۴. محدودیت‌ها / تصمیمات کارفرما / اسکرین‌شات‌ها

`KNOWN_LIMITATIONS.md` (۹ محدودیت مستند + ۶ تصمیم کارفرما) · اسکرین‌شات‌ها در `vimashop-implementation/screenshots/` (desktop/mobile/tablet/first-fold/interactions)

## ۲۵/۲۶. دستور اجرا و Preview

`bun run dev` → Preview Panel (سمت راست رابط)؛ برای باز شدن در تب جدا: دکمه «Open in New Tab» بالای پنل Preview. (آدرس‌های localhost برای کاربر نهایی قابل استفاده نیستند.)

## ۲۷. آمادگی مرحله ۴

**READY** — `NEXT_PHASE_HANDOFF.md` شامل ساختار نهایی، اولویت اصلاحات (pixel-diff، تبلت دقیق، hover-states) و نکات فنی cascade است.
