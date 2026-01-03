// src/app/[lang]/layout.tsx
import type { ReactNode } from "react";

import RootClientWrapper from "@/components/RootClientWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/GlobalLanguageSwitcher";
import GDPRBanner from "@/components/GDPRBanner";
import Reveal from "@/components/ui/Reveal";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";
import GlobalLanguageSwitcher from "@/components/GlobalLanguageSwitcher";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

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

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps) {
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
        <Reveal />

        <Header dict={dict} lang={locale} />
        <GlobalLanguageSwitcher currentLang={locale} />

        <main className="relative z-10 min-h-screen pt-0">
          {children}
        </main>

        <Footer dict={dict.footer} lang={locale} />
        <GDPRBanner t={dict.gdpr} lang={locale} />
      </RootClientWrapper>
    </>
  );
}
