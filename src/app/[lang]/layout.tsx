// src/app/[lang]/layout.tsx
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GDPRBanner from "@/components/GDPRBanner";
import LanguageSwitcher from "@/components/LanguageSwitcher";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";

/* --------------------------------------------------------
 * Типизация params для App Router (строго)
 * ------------------------------------------------------ */
interface LayoutProps {
  children: React.ReactNode;
  params: { lang: string };
}

/* --------------------------------------------------------
 * Проверка корректности локали
 * ------------------------------------------------------ */
const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

/* --------------------------------------------------------
 * Static params (Sitemap-like behaviour)
 * ------------------------------------------------------ */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/* --------------------------------------------------------
 * Dynamic Metadata for each locale
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: { params: { lang: string } }) {
  const lang = isValidLocale(params.lang) ? params.lang : defaultLocale;

  return generateSeo({
    lang,
    path: `/${lang}`,
    title: "Corebit Systems",
    description:
      "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
  });
}

/* --------------------------------------------------------
 * MAIN LAYOUT
 * ------------------------------------------------------ */
export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  const dict = await getDictionary(locale);

  /* RTL поддержка (на будущее) */
  const dir = ["ar", "he", "fa"].includes(locale) ? "rtl" : "ltr";

  /* Base-level JSON-LD (Organization/Site отключены здесь) */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    specific: { kind: "none" },
  });

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="relative min-h-screen bg-corebit-dark text-corebit-light antialiased">
        
        {/* JSON-LD injected to <head> */}
        <StructuredData jsonLd={jsonLd} />

        {/* MAIN STRUCTURE */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header dict={dict} lang={locale} />

          <main className="flex-1">{children}</main>

          <Footer dict={dict.footer} lang={locale} />

          <LanguageSwitcher currentLang={locale} />

          <GDPRBanner t={dict.gdpr} lang={locale} />
        </div>

      </body>
    </html>
  );
}
