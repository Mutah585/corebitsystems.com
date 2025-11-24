// src/app/[lang]/layout.tsx
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GDPRBanner from "@/components/GDPRBanner";
import LanguageSwitcher from "@/components/LanguageSwitcher";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  return generateSeo({
    lang: locale,
    path: `/${locale}`,
    title: "Corebit Systems",
    description:
      "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
  });
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  const dict = await getDictionary(locale);
  const dir = ["ar", "he", "fa"].includes(locale) ? "rtl" : "ltr";

  const jsonLd = buildAllJsonLd({
    includeOrganization: true,
    includeWebsite: true,
    specific: { kind: "none" },
  });

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased`}
      >
        {/* JSON-LD */}
        <SeoHead jsonLd={jsonLd} />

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