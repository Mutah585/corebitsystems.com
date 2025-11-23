// src/app/layout.tsx
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import StaticBackground from "@/components/StaticBackground";

import { StructuredData } from "@/seo/StructuredData";
import { SEO_BASE } from "@/seo/config";
import { buildAllJsonLd } from "@/seo/jsonld/all";

/**
 * Глобальный JSON-LD (Organization + Website)
 * Статичен → рендерится один раз.
 */
const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

/**
 * Глобальные метаданные (минимум, остальное — на страницах через generateSeo)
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

/**
 * CSP вынесена в переменную, чтобы не оставлять мусор в <head>
 * Эта версия — безопасная и совместима с Next.js + hydration.
 */
const CSP = `
  default-src 'self';
  img-src 'self' data: https: blob:;
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  connect-src 'self' https:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
`
  .replace(/\s+/g, " ")
  .trim();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="bg-corebit-dark text-corebit-light"
    >
      <head>
        {/* Security */}
        <meta httpEquiv="Content-Security-Policy" content={CSP} />

        {/* Preload шрифта — безопасно, Next не дублирует */}
        <link
          rel="preload"
          href="/fonts/geist-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>

      <body
        className={`relative min-h-screen overflow-x-hidden bg-transparent antialiased ${GeistSans.className}`}
      >
        {/* Глобальный JSON-LD (организация + сайт) */}
        <StructuredData jsonLd={globalJsonLd} />

        {/* Фоновая анимация */}
        <StaticBackground />

        {/* Контент */}
        {children}
      </body>
    </html>
  );
}
