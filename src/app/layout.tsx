import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "جنرال انرژی | General Energy",
  description:
    "خرید تجهیزات خورشیدی، برق اضطراری، گرمایش و سرمایش، پمپ و ابزار دقیق برای کاربرد خانگی، تجاری و صنعتی از جنرال انرژی (General Energy)",
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/assets/energy/ge-mark.svg", type: "image/svg+xml" },
      { url: "/assets/energy/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
  },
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
