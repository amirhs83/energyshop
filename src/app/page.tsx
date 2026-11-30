"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FileText,
  Boxes,
  Images,
  Layers,
  ScanSearch,
  Database,
  Palette,
  Ruler,
  ExternalLink,
  Loader2,
} from "lucide-react";

type Stats = {
  totalFiles: number;
  totalBytes: number;
  screenshots: number;
  components: number;
  sliders: number;
  products: number;
  categories: number;
  brands: number;
  stories: number;
  assets: number;
  fonts: number;
  colors: number;
  cssFiles: number;
  viewports: number;
  realBreakpoint: string;
  technologies: string[];
};

type ReportMeta = { id: string; title: string; desc: string };

type ComponentItem = {
  id: string;
  name: string;
  type: string;
  desc: string;
  file: string;
  visible: { desktop: boolean; tablet: boolean; mobile: boolean };
};

type SliderItem = {
  index: number;
  cls: string;
  slideCount: number;
  slideWidth: number | null;
  libraryParams: {
    slidesPerView?: number | string;
    spaceBetween?: number;
    loop?: boolean;
    speed?: number;
    autoplay?: { delay?: number } | boolean | null;
  } | null;
};

type Product = {
  title: string;
  url: string | null;
  image: string | null;
  cardClass: string;
  prices: { cls: string; text: string }[];
  discountText: string | null;
};

type Snapshot = {
  products: Product[];
  categories: { text: string; src: string | null }[];
  brands: { src: string; alt: string | null }[];
  stories: { text: string; src: string | null }[];
  blogs: { text: string; img: string | null; href: string | null }[];
  banners: { src: string; alt: string | null; natural: { w: number; h: number } }[];
};

type ExtractionData = {
  ok: boolean;
  stats: Stats;
  reports: ReportMeta[];
  componentIndex: { components: ComponentItem[] } | null;
  sliders: SliderItem[];
  snapshot: Snapshot;
  perf: { navigationTiming?: { ttfb?: number }; cumulativeLayoutShift?: number; resources?: { count?: number } } | null;
  screenshots: { file: string; kind: string; viewport: string; note: string | null }[];
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Minimal markdown renderer for the report subset (headings, tables, lists, bold, code). */
function renderMarkdown(md: string): React.ReactNode[] {
  const lines = md.split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  const inline = (text: string): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let idx = 0;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) parts.push(text.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("**")) {
        parts.push(
          <strong key={`b${idx++}`} className="font-bold">
            {tok.slice(2, -2)}
          </strong>
        );
      } else {
        parts.push(
          <code key={`c${idx++}`} className="rounded bg-muted px-1 py-0.5 text-[0.85em] font-mono" dir="ltr">
            {tok.slice(1, -1)}
          </code>
        );
      }
      last = m.index + tok.length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push(
        <pre key={key++} dir="ltr" className="my-3 overflow-x-auto rounded-md bg-zinc-950 p-3 text-xs text-zinc-100">
          <code>{buf.join("\n")}</code>
        </pre>
      );
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      const cls =
        level === 1
          ? "mt-5 mb-3 text-xl font-extrabold"
          : level === 2
            ? "mt-5 mb-2 text-lg font-bold"
            : level === 3
              ? "mt-4 mb-2 text-base font-semibold"
              : "mt-3 mb-1 text-sm font-semibold";
      out.push(
        <p key={key++} className={cls}>
          {inline(h[2])}
        </p>
      );
      i++;
      continue;
    }
    if (line.trimStart().startsWith("|") && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const rows: string[][] = [];
      const parseRow = (l: string) =>
        l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const header = parseRow(line);
      i += 2;
      while (i < lines.length && lines[i].trimStart().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      out.push(
        <div key={key++} className="my-3 max-h-96 overflow-auto rounded-md border" dir="rtl">
          <table className="w-full text-sm">
            <thead className="bg-muted/60">
              <tr>
                {header.map((cell, ci) => (
                  <th key={ci} className="border-b px-3 py-2 text-right font-semibold whitespace-nowrap">
                    {inline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="even:bg-muted/30">
                  {row.map((cell, ci) => (
                    <td key={ci} className="border-b px-3 py-2 align-top">
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(<li key={items.length}>{inline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>);
        i++;
      }
      out.push(
        <ul key={key++} className="my-2 list-disc space-y-1 pr-5 text-sm leading-7">
          {items}
        </ul>
      );
      continue;
    }
    if (/^\s*\d+\.\s/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^\s*\d+\.\s/.test(lines[i])) {
        items.push(<li key={items.length}>{inline(lines[i].replace(/^\s*\d+\.\s/, ""))}</li>);
        i++;
      }
      out.push(
        <ol key={key++} className="my-2 list-decimal space-y-1 pr-5 text-sm leading-7">
          {items}
        </ol>
      );
      continue;
    }
    if (line.trim() === "") {
      i++;
      continue;
    }
    if (/^\s*>/.test(line)) {
      out.push(
        <blockquote key={key++} className="my-2 border-r-4 border-amber-400 pr-3 text-sm text-muted-foreground">
          {inline(line.replace(/^\s*>\s?/, ""))}
        </blockquote>
      );
      i++;
      continue;
    }
    out.push(
      <p key={key++} className="my-1.5 text-sm leading-7">
        {inline(line)}
      </p>
    );
    i++;
  }
  return out;
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <Card className="border border-border/60 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-extrabold leading-tight" dir="ltr">
            {value}
          </p>
          {sub ? <p className="text-[11px] text-muted-foreground">{sub}</p> : null}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const [data, setData] = useState<ExtractionData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeReport, setActiveReport] = useState<string>("EXTRACTION_REPORT.md");
  const [reportContent, setReportContent] = useState<string | null>(null);
  const [reportLoading, setReportLoading] = useState(false);

  useEffect(() => {
    fetch("/api/extraction")
      .then((r) => r.json())
      .then((j) => {
        if (j.ok) setData(j);
        else setError(j.error || "خطا در بارگذاری داده‌ها");
      })
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setReportLoading(true);
      setReportContent(null);
      fetch(`/api/extraction/file?path=${encodeURIComponent(activeReport)}`)
        .then((r) => r.json())
        .then((j) => {
          if (j.ok) setReportContent(j.content);
          else setReportContent("خطا در بارگذاری گزارش.");
        })
        .catch(() => setReportContent("خطا در بارگذاری گزارش."))
        .finally(() => setReportLoading(false));
    }, 0);
    return () => clearTimeout(timer);
  }, [activeReport]);

  const rendered = useMemo(() => (reportContent ? renderMarkdown(reportContent) : null), [reportContent]);

  const fileUrl = (p: string) => `/api/extraction/file?path=${encodeURIComponent(p)}`;

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#faf9f7] text-foreground">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold sm:text-2xl">
                مرجع مهندسی معکوس صفحه اصلی ویماشاپ
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                استخراج کامل و مستند از{" "}
                <a
                  href="https://car.vimascript.ir/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-amber-700 underline underline-offset-4 hover:text-amber-800"
                  dir="ltr"
                >
                  car.vimascript.ir
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span className="mx-2 text-zinc-300">|</span>
                فقط تحلیل و مستندسازی — بدون بازطراحی
              </p>
            </div>
            <Badge variant="outline" className="border-amber-300 bg-amber-50 px-3 py-1.5 text-amber-800">
              فاز ۱ استخراج تکمیل شد
            </Badge>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {error ? (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4 text-sm text-red-700">{error}</CardContent>
          </Card>
        ) : !data ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : (
          <>
            {/* Stats */}
            <section aria-label="آمار استخراج" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              <StatCard icon={<Boxes className="h-5 w-5" />} label="فایل خروجی" value={String(data.stats.totalFiles)} sub={formatBytes(data.stats.totalBytes)} />
              <StatCard icon={<ScanSearch className="h-5 w-5" />} label="Viewportهای اندازه‌گیری‌شده" value={String(data.stats.viewports)} sub={`Breakpoint واقعی: ${data.stats.realBreakpoint}`} />
              <StatCard icon={<Layers className="h-5 w-5" />} label="کامپوننت منطقی" value={String(data.stats.components)} sub={`${data.stats.sliders} اسلایدر Swiper`} />
              <StatCard icon={<Images className="h-5 w-5" />} label="اسکرین‌شات مرجع" value={String(data.stats.screenshots)} sub="دسکتاپ، تبلت، موبایل، کامپوننت" />
              <StatCard icon={<Database className="h-5 w-5" />} label="محصول Snapshot شده" value={String(data.stats.products)} sub={`${data.stats.categories} دسته‌بندی، ${data.stats.brands} برند`} />
              <StatCard icon={<Palette className="h-5 w-5" />} label="رنگ استخراج‌شده از CSS" value={String(data.stats.colors)} sub={`${data.stats.cssFiles} فایل CSS واقعی`} />
              <StatCard icon={<FileText className="h-5 w-5" />} label="Asset تصویری" value={String(data.stats.assets)} sub={`${data.stats.fonts} فایل فونت`} />
              <StatCard icon={<Ruler className="h-5 w-5" />} label="TTFB مرجع" value={`${Math.round(data.perf?.navigationTiming?.ttfb ?? 0)} ms`} sub={`CLS: ${data.perf?.cumulativeLayoutShift ?? "-"}`} />
            </section>

            {/* Technologies */}
            <section aria-label="تکنولوژی‌ها" className="mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">تکنولوژی‌های شناسایی‌شده (مبتنی بر شواهد)</CardTitle>
                  <CardDescription>منبع تشخیص و میزان اطمینان در گزارش تکنولوژی</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2 p-4 pt-0">
                  {(data.stats.technologies.length
                    ? data.stats.technologies
                    : ["Laravel", "Vue 3", "Vite", "Bootstrap 5 RTL", "Swiper", "RemixIcon", "IRANYekanX"]
                  ).map((t) => (
                    <Badge key={t} className="bg-amber-600 text-white hover:bg-amber-700" dir="ltr">
                      {t}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </section>

            {/* Tabs */}
            <Tabs defaultValue="reports" className="mt-6">
              <TabsList className="flex h-auto flex-wrap justify-start gap-1 bg-white p-1 shadow-sm">
                <TabsTrigger value="reports" className="gap-1.5 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                  <FileText className="h-4 w-4" /> گزارش‌ها
                </TabsTrigger>
                <TabsTrigger value="components" className="gap-1.5 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                  <Layers className="h-4 w-4" /> کامپوننت‌ها
                </TabsTrigger>
                <TabsTrigger value="sliders" className="gap-1.5 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                  <ScanSearch className="h-4 w-4" /> اسلایدرها
                </TabsTrigger>
                <TabsTrigger value="products" className="gap-1.5 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                  <Database className="h-4 w-4" /> محصولات
                </TabsTrigger>
                <TabsTrigger value="shots" className="gap-1.5 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                  <Images className="h-4 w-4" /> اسکرین‌شات‌ها
                </TabsTrigger>
              </TabsList>

              {/* Reports */}
              <TabsContent value="reports" className="mt-4">
                <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
                  <nav aria-label="فهرست گزارش‌ها" className="flex flex-col gap-2">
                    {data.reports.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => setActiveReport(r.id)}
                        className={`rounded-lg border p-3 text-right transition-colors ${
                          activeReport === r.id
                            ? "border-amber-500 bg-amber-50"
                            : "border-border bg-white hover:border-amber-300"
                        }`}
                      >
                        <p className="text-sm font-bold">{r.title}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{r.desc}</p>
                      </button>
                    ))}
                  </nav>
                  <Card className="min-w-0">
                    <CardContent className="p-5">
                      {reportLoading ? (
                        <div className="flex items-center gap-2 py-16 text-muted-foreground">
                          <Loader2 className="h-5 w-5 animate-spin" />
                          در حال بارگذاری گزارش…
                        </div>
                      ) : (
                        <div className="max-h-[75vh] overflow-y-auto pr-1">{rendered}</div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Components */}
              <TabsContent value="components" className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(data.componentIndex?.components ?? []).map((c) => (
                    <Card key={c.id} className="border-border/60 shadow-sm">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-bold">{c.name}</CardTitle>
                          <Badge variant="secondary" className="shrink-0 text-[10px]">
                            {c.id}
                          </Badge>
                        </div>
                        <CardDescription className="text-xs">{c.desc}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="flex flex-wrap gap-1.5 text-[11px]">
                          <Badge variant="outline">{c.type}</Badge>
                          {c.visible.desktop && <Badge className="bg-emerald-600 text-white">دسکتاپ</Badge>}
                          {c.visible.tablet && <Badge className="bg-emerald-700 text-white">تبلت</Badge>}
                          {c.visible.mobile && <Badge className="bg-emerald-800 text-white">موبایل</Badge>}
                        </div>
                        <p className="mt-2 truncate font-mono text-[10px] text-muted-foreground" dir="ltr" title={c.file}>
                          {c.file}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Sliders */}
              <TabsContent value="sliders" className="mt-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">۱۷ اسلایدر فعال با پارامترهای واقعی Swiper</CardTitle>
                    <CardDescription>استخراج مستقیم از instanceهای Swiper در مرورگر</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ScrollArea className="max-h-[70vh]">
                      <div className="px-4 pb-4">
                        <div className="overflow-auto rounded-md border">
                          <table className="w-full text-sm">
                            <thead className="bg-muted/60">
                              <tr>
                                <th className="px-3 py-2 text-right">#</th>
                                <th className="px-3 py-2 text-right">کلاس</th>
                                <th className="px-3 py-2 text-right">اسلاید</th>
                                <th className="px-3 py-2 text-right">عرض اسلاید</th>
                                <th className="px-3 py-2 text-right">در نما</th>
                                <th className="px-3 py-2 text-right">فاصله</th>
                                <th className="px-3 py-2 text-right">Autoplay</th>
                              </tr>
                            </thead>
                            <tbody>
                              {data.sliders.map((s) => (
                                <tr key={s.index} className="even:bg-muted/30">
                                  <td className="border-t px-3 py-2" dir="ltr">{s.index}</td>
                                  <td className="border-t px-3 py-2 font-mono text-xs" dir="ltr">{s.cls.slice(0, 42)}</td>
                                  <td className="border-t px-3 py-2" dir="ltr">{s.slideCount}</td>
                                  <td className="border-t px-3 py-2" dir="ltr">{s.slideWidth ?? "-"}</td>
                                  <td className="border-t px-3 py-2" dir="ltr">
                                    {typeof s.libraryParams?.slidesPerView === "number"
                                      ? s.libraryParams.slidesPerView
                                      : String(s.libraryParams?.slidesPerView ?? "-")}
                                  </td>
                                  <td className="border-t px-3 py-2" dir="ltr">{s.libraryParams?.spaceBetween ?? "-"}</td>
                                  <td className="border-t px-3 py-2" dir="ltr">
                                    {s.libraryParams?.autoplay && typeof s.libraryParams.autoplay === "object"
                                      ? `${s.libraryParams.autoplay.delay}ms`
                                      : "-"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Products */}
              <TabsContent value="products" className="mt-4">
                <div className="space-y-6">
                  <section aria-label="دسته‌بندی‌ها">
                    <h2 className="mb-3 text-base font-bold">دسته‌بندی‌ها (اسلایدر دایره‌ای)</h2>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {data.snapshot.categories.slice(0, 12).map((c, i) => (
                        <div key={i} className="flex w-28 shrink-0 flex-col items-center gap-2 rounded-xl border bg-white p-3 text-center">
                          {c.src ? (
                             
                            <img src={c.src} alt={c.text || "دسته‌بندی"} className="h-16 w-16 rounded-full object-cover ring-2 ring-amber-200" loading="lazy" />
                          ) : null}
                          <p className="line-clamp-2 text-[11px] leading-4">{c.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  <Separator />
                  <section aria-label="محصولات">
                    <h2 className="mb-3 text-base font-bold">
                      محصولات Snapshot شده ({data.snapshot.products.length})
                    </h2>
                    <div className="grid max-h-[60vh] gap-3 overflow-y-auto rounded-xl sm:grid-cols-2 lg:grid-cols-4">
                      {data.snapshot.products.map((p, i) => (
                        <Card key={i} className="border-border/60 shadow-sm transition-shadow hover:shadow-md">
                          <CardContent className="p-3">
                            <div className="flex items-start gap-3">
                              {p.image ? (
                                 
                                <img src={p.image} alt={p.title} className="h-16 w-16 shrink-0 rounded-lg border object-cover" loading="lazy" />
                              ) : null}
                              <div className="min-w-0">
                                <p className="line-clamp-2 text-xs font-medium leading-5">{p.title}</p>
                                <p className="mt-1 text-sm font-extrabold text-amber-800" dir="ltr">
                                  {p.prices?.[0]?.text ?? "-"}
                                </p>
                                {p.discountText ? (
                                  <Badge className="mt-1 bg-red-600 text-white text-[10px]">
                                    {p.discountText}٪ تخفیف
                                  </Badge>
                                ) : null}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </section>
                  <Separator />
                  <section aria-label="برندها">
                    <h2 className="mb-3 text-base font-bold">برندها</h2>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {data.snapshot.brands.slice(0, 12).map((b, i) => (
                        <div key={i} className="flex h-20 w-32 shrink-0 items-center justify-center rounded-xl border bg-white p-3">
                          {b.src ? (
                             
                            <img src={b.src} alt={b.alt || "برند"} className="max-h-full max-w-full object-contain" loading="lazy" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </TabsContent>

              {/* Screenshots */}
              <TabsContent value="shots" className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {data.screenshots
                    .filter((s) => s.kind === "fullpage" || s.kind === "first-fold" || s.kind === "interaction")
                    .map((s) => (
                      <Card key={s.file} className="overflow-hidden border-border/60 shadow-sm transition-shadow hover:shadow-md">
                        <div className="relative h-44 overflow-hidden bg-white">
                          
                          <img
                            src={fileUrl(s.file)}
                            alt={`اسکرین‌شات ${s.file}`}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        </div>
                        <CardContent className="p-3">
                          <p className="truncate font-mono text-[10px] text-muted-foreground" dir="ltr" title={s.file}>
                            {s.file}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            <Badge variant="outline" className="text-[10px]">{s.kind}</Badge>
                            <Badge variant="secondary" className="text-[10px]" dir="ltr">{s.viewport}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Output location */}
            <section aria-label="محل خروجی" className="mt-6">
              <Card className="border-amber-200 bg-amber-50/60">
                <CardContent className="p-4 text-sm leading-7">
                  تمام خروجی‌ها در پوشه{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs" dir="ltr">
                    /home/z/my-project/vimashop-extraction/
                  </code>{" "}
                  ذخیره شده است؛ شامل ۳۰۲ فایل: گزارش‌ها، ۱۰ فایل CSS، ۲۲ فایل فونت، ۸۸ تصویر با SHA-256،
                  اندازه‌گیری ۱۳ Viewport، اسکن ۳۰ عرض برای Breakpoint، و اسکریپت‌های قابل تکرار.
                </CardContent>
              </Card>
            </section>
          </>
        )}
      </main>

      {/* Sticky footer */}
      <footer className="mt-auto border-t bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-6">
          <p className="text-xs text-muted-foreground">
            مرجع استخراج ویماشاپ — تولیدشده از رفتار واقعی مرورگر، DOM رندرشده و CSS عمومی سایت مرجع
          </p>
          <p className="text-xs text-muted-foreground" dir="ltr">
            Extract Everything. Assume Nothing. Redesign Nothing.
          </p>
        </div>
      </footer>
    </div>
  );
}
