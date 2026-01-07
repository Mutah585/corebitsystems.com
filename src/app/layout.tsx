// src/app/layout.tsx
import "./styles/globals.css";
import { GeistSans } from "geist/font/sans";
import { headers } from "next/headers";

import StaticBackground from "@/components/StaticBackground";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { locales, defaultLocale, type Locale } from "@/lib/i18n";

const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

export const metadata = {
  metadataBase: new URL("https://corebitsystems.io"),
};

/* --------------------------------------------------------
 * Resolve locale from URL path
 * ------------------------------------------------------ */
function resolveLangFromPath(pathname: string | null): Locale {
  if (!pathname) return defaultLocale;

  const firstSegment = pathname.split("/")[1];
  return locales.includes(firstSegment as Locale)
    ? (firstSegment as Locale)
    : defaultLocale;
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers(); // ✅ ВОТ ЭТО КЛЮЧ
  const pathname = headersList.get("x-pathname");
  const lang = resolveLangFromPath(pathname);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased ${GeistSans.className}`}
        data-scroll-behavior="smooth"
      >
        <SeoHead jsonLd={globalJsonLd} />
        <StaticBackground />
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
