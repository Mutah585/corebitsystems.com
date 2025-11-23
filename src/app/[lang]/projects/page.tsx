// src/app/[lang]/projects/page.tsx
import Projects from "@/components/Projects";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";

interface PageProps {
  params: Promise<{ lang: string }>;
}

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/projects`,
    title: dict.projects.title,
    description: dict.projects.subtitle,
  });
}

export default async function ProjectsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: "Home", url: `/${locale}` },
      { name: dict.projects.title, url: `/${locale}/projects` },
    ],
    specific: {
      kind: "article",
      data: {
        headline: dict.projects.title,
        description: dict.projects.subtitle,
        image: ["/og-corebit.jpg"],
        datePublished: "2024-01-01",
        author: { name: "Corebit Systems" },
        url: `https://corebitsystems.com/${locale}/projects`,
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <StructuredData jsonLd={jsonLd} />

      {/* 🔥 Передаём язык! */}
      <Projects t={dict.projects} lang={locale} />
    </main>
  );
}
