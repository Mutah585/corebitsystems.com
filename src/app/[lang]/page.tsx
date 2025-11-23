// src/app/[lang]/page.tsx
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import GDPRBanner from "@/components/GDPRBanner";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */
const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isValidLocale(lang) ? lang : defaultLocale;
}

/* --------------------------------------------------------
 * SEO — через единый генератор
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await getLocale(params);
  const t = await getDictionary(lang);

  return generateSeo({
    lang,
    path: `/${lang}`,
    title: t.home.title,
    description: t.home.subtitle,
  });
}

/* --------------------------------------------------------
 * Главная страница
 * ------------------------------------------------------ */
export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await getLocale(params);
  const t = await getDictionary(lang);

  const heroT = {
    title: t.home.title,
    subtitle: t.home.subtitle,
    cta: t.home.cta || "Get Started",
  };

  // JSON-LD для главной страницы
  const jsonLd = buildAllJsonLd({
    includeOrganization: false, // уже в RootLayout
    includeWebsite: false,      // уже в RootLayout
    specific: { kind: "none" },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative">
      <StructuredData jsonLd={jsonLd} />

      <Hero t={heroT} lang={lang} />
      <Stats t={t.stats} lang={lang} />
      <About t={t.about} lang={lang} />
      <Services t={t.services} lang={lang} />
      <Contact t={t.contact} />

      <GDPRBanner t={t.gdpr} lang={lang} />
    </main>
  );
}
