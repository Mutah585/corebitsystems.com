// src/app/layout.tsx
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import StaticBackground from "@/components/StaticBackground";

import { SeoHead } from "@/seo/SeoHead";
import { SEO_BASE } from "@/seo/config";
import { buildAllJsonLd } from "@/seo/jsonld/all";

/**
 * Глобальный JSON-LD (Organization + Website)
 */
const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

/**
 * Глобальные метаданные
 */
export const metadata = {
  metadataBase: new URL(SEO_BASE.siteUrl),
  title: {
    default: SEO_BASE.defaultTitle,
    template: "%s | Corebit Systems",
  },
  description: SEO_BASE.defaultDescription,
  icons: {
    icon: SEO_BASE.favicon,
    apple: SEO_BASE.appleTouchIcon,
    shortcut: SEO_BASE.favicon,
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload CDN-шрифта */}
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/geistsans/v1/GeistSans-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>

      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased ${GeistSans.className}`}
      >
        {/* Глобальный JSON-LD */}
        <SeoHead jsonLd={globalJsonLd} />

        {/* Фон */}
        <StaticBackground />

        {/* Контент */}
        {children}
      </body>
    </html>
  );
}