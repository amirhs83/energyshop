# RESPONSIVE_VALIDATION — VimaShop Stage 3

**روش:** بررسی واقعی هر ۱۳ viewport الزامی با agent-browser (set viewport + reload + اندازه‌گیری scrollWidth/clientWidth/pageH + اسکرین‌شات).

## ۱. Horizontal Overflow — صفر در همه viewportها

```
1920×1080: scrollW=1920 clientW=1920 ✓ | 1440×900: ✓ | 1366×768: ✓ | 1280×800: ✓
1024×768: ✓ | 834×1194: ✓ | 768×1024: ✓
440×956: ✓ | 430×932: ✓ | 414×896: ✓ | 390×844: ✓ | 375×812: ✓ | 360×800: ✓
```

**Unintended Horizontal Overflow = 0** (بدون استفاده از `overflow-x:hidden` برای پنهان‌سازی).

## ۲. Breakpoint اصلی 768px (سوییچ هدر/ناوبری)

| حالت | دسکتاپ (≥768) | موبایل (≤767) |
|---|---|---|
| Campaign banner | img دسکتاپ (2880×100) | img موبایل (7000×500) |
| DesktopHeader | visible — 121px | hidden |
| MobileHeader | hidden | visible — 115px |
| BottomNavigation | hidden (`d-md-none`) | visible fixed bottom |
| FloatingSupport | 58×58 / right 28 | 55×55 / right 20 |
| Container padding | 12px (≤767 و ≥1600) / 27.2px (768–1440) | 12px |

بررسی‌شده در 767/768/769 (سوییچ تمیز، بدون flash).

## ۳. Breakpointهای Swiper (از slider-configurations.json)

تمام ۱۳ instance با breakpoints واقعی مرجع پیاده‌سازی شدند — نمونه تأییدشده:
- Stories: 3→4→5→6→7→9→11→12→13 per view (120→1300)
- Amazing: 1→2→3→4→5→6 (120→1250)
- Timed: 2.5→3.5→4.5→5.5→7.5→9.5 با spaceBetween متغیر 8→22
- Smart: 1→1→2→3 (120/600/768/992)

## ۴. نسخه موبایل (@390x844)

- ارتفاع کل: 10022 در برابر مرجع 10035 (Δ −13px ≈ 0.13٪)
- هدر موبایل مستقل پیاده شد (نه نسخه کوچک‌شده دسکتاپ): hamburger 40×40 + dropdown (نه drawer) + logo 105.6×32 + search 42px
- Bottom navigation: fixed bottom، آیتم خانه active با pill آبی (مطابق CSS li.active)
- Support: 55×55 right 20
- Full-bleed بخش‌ها (بنرها، S03/S10/S13/S15) مطابق مرجع

## ۵. اسلایدرها در تغییر اندازه

Swiper با `breakpoints` مرجع initialize می‌شود و `swiper.destroy()` در unmount + رندر SSR (۱۲۴ اسلاید بدون init server-side) باعث می‌شود resize بدون layout shift باشد. بررسی resize بین 1920→390→1920 موفق.

## ۶. Tablet (768/834)

- هدر دسکتاپ با padding 27.2px regime (قاعده 768–1440 از design-tokens)
-Stories 7 per view، categories 6، grid 4 per view — مطابق breakpoints مرجع
- ارتفاع کل: 8115/8129 در برابر 8077/8091 مرجع (Δ +38 ≈ 0.47٪)
