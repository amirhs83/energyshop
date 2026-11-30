import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "فروشگاه اینترنتی ویماشاپ",
  description:
    "خرید انواع لوازم یدکی، لوازم مصرفی و لوازم جانبی خودرو با بهترین قیمت از فروشگاه اینترنتی ویماشاپ",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body id="light">{children}</body>
    </html>
  );
}
