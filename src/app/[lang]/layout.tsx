// src/app/[lang]/layout.tsx
import type { ReactNode } from "react";

import RootClientWrapper from "@/components/RootClientWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import GDPRBanner from "@/components/GDPRBanner";
import Reveal from "@/components/ui/Reveal";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/* --------------------------------------------------------
 * SEO ДЛЯ ЯЗЫКОВОГО СЕГМЕНТА
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  return generateSeo({
    lang: locale,
    path: `/${locale}`,
  });
}

/* --------------------------------------------------------
 * LAYOUT
 * ------------------------------------------------------ */
export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  const dict = await getDictionary(locale);

  const jsonLd = buildAllJsonLd({
    includeOrganization: true,
    includeWebsite: true,
  });

  return (
    <>
      <SeoHead jsonLd={jsonLd} />

      <RootClientWrapper>
        {/* 🔹 GLOBAL REVEAL ENGINE */}
        <Reveal />

        <Header dict={dict} lang={locale} />
        <LanguageSwitcher currentLang={locale} />

        <main className="relative z-10 min-h-screen pt-0">
          {children}
        </main>

        <Footer dict={dict.footer} lang={locale} />

        {/* ✅ GDPR BANNER — ГЛОБАЛЬНО ДЛЯ ВСЕХ СТРАНИЦ */}
        <GDPRBanner t={dict.gdpr} lang={locale} />
      </RootClientWrapper>
    </>
  );
}
