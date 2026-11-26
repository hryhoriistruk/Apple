import type { Metadata, Viewport } from "next";
import { Onest, Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Both families ship Cyrillic — required for the Ukrainian storefront.
const sans = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin", "cyrillic"], variable: "--font-serif", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "LOKYNEX SHOP — Premium Apple Electronics", template: "%s — LOKYNEX SHOP" },
  description: "iPhone, MacBook, iPad, Apple Watch and accessories. Delivery across Ukraine, official warranty.",
  openGraph: { siteName: "LOKYNEX SHOP", locale: "en_US", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
