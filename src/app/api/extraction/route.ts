import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "vimashop-extraction");

const REPORTS = [
  { id: "EXTRACTION_REPORT.md", title: "گزارش جامع استخراج", desc: "۲۵ بخش کامل تحلیل صفحه اصلی" },
  { id: "IMPLEMENTATION_HANDOFF.md", title: "سند انتقال پیاده‌سازی", desc: "معماری، کارت‌ها، معیارهای پذیرش" },
  { id: "TECHNOLOGY_REPORT.md", title: "گزارش تکنولوژی", desc: "Laravel، Vue 3، Vite، Swiper و شواهد" },
  { id: "VALIDATION_REPORT.md", title: "گزارش اعتبارسنجی", desc: "وضعیت ۲۸ مورد VERIFIED/PARTIAL" },
  { id: "LIMITATIONS.md", title: "محدودیت‌ها", desc: "۹ محدودیت مستندشده" },
  { id: "README.md", title: "راهنمای پوشه", desc: "ساختار و دستور اجرای اسکریپت‌ها" },
];

export async function GET() {
  try {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, "extraction-manifest.json"), "utf8")
    );

    const readJson = (rel: string) => {
      try {
        return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
      } catch {
        return null;
      }
    };

    const snapshot = readJson("data/homepage-snapshot.json");
    const componentIndex = readJson("components/component-index.json");
    const sliders = readJson("behavior/sliders.json");
    const breakpoints = readJson("measurements/breakpoint-analysis.json");
    const tech = readJson("TECHNOLOGY_REPORT.json");
    const perf = readJson("performance/performance-report.json");
    const colors = readJson("design-system/colors-css-usage.json");
    const typography = readJson("design-system/typography-usage.json");
    const cardsDesktop = readJson("components/product-cards/desktop-card-analysis.json");

    const screenshots: { file: string; kind: string; viewport: string; note: string | null }[] = [];
    try {
      const shotManifest = JSON.parse(
        fs.readFileSync(path.join(ROOT, "screenshots/screenshot-manifest.json"), "utf8")
      );
      for (const s of shotManifest.items) {
        screenshots.push({
          file: s.file,
          kind: s.kind,
          viewport: s.viewport,
          note: s.note,
        });
      }
    } catch {
      // no screenshots manifest
    }

    const stats = {
      totalFiles: manifest.totalFiles,
      totalBytes: manifest.totalBytes,
      screenshots: screenshots.length,
      components: componentIndex?.components?.length ?? 0,
      sliders: sliders?.length ?? 0,
      products: snapshot?.products?.length ?? 0,
      categories: snapshot?.categories?.length ?? 0,
      brands: snapshot?.brands?.length ?? 0,
      stories: snapshot?.stories?.length ?? 0,
      assets: (() => {
        try {
          const am = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/asset-manifest.json"), "utf8"));
          return am.totalUnique;
        } catch {
          return 0;
        }
      })(),
      fonts: (() => {
        try {
          const fm = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/fonts/font-manifest.json"), "utf8"));
          return fm.length;
        } catch {
          return 0;
        }
      })(),
      colors: colors?.length ?? 0,
      cssFiles: 10,
      viewports: 13,
      realBreakpoint: "768px",
      technologies: tech?.detected?.map((d: { name: string }) => d.name) ?? [],
    };

    return NextResponse.json({
      ok: true,
      stats,
      reports: REPORTS,
      componentIndex,
      sliders,
      snapshot,
      breakpoints,
      cardsDesktop,
      perf,
      typography,
      screenshots,
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "unknown error" },
      { status: 500 }
    );
  }
}
