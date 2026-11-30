import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "مرجع مهندسی معکوس صفحه اصلی ویماشاپ",
  description:
    "استخراج کامل، مستند و مبتنی بر شواهد از صفحه اصلی car.vimascript.ir — DOM، CSS، اندازه‌گیری‌ها، تایپوگرافی، رنگ‌ها، کارت محصولات، اسلایدرها و اسکرین‌شات‌های مرجع.",
  robots: { index: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
