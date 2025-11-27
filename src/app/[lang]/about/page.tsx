// src/app/[lang]/about/page.tsx
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * SEO (Server-Side)
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/about`,
    title: dict.about.title,
    description: dict.about.text,
  });
}

/* --------------------------------------------------------
 * About Page
 * ------------------------------------------------------ */
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/about`;

  /* --------------------------------------------------------
   * JSON-LD (with custom WebPage + Organization Stats)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: [
      { name: "Home", url: `${SEO_BASE.siteUrl}/${locale}` },
      { name: dict.about.title, url: pageUrl },
    ],

    specific: {
      kind: "WebPage",
      data: {
        "@type": "AboutPage",
        name: dict.about.title,
        description: dict.about.text,
        url: pageUrl,
        dateModified: new Date().toISOString(),

        about: {
          "@type": "Organization",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
          numberOfProjects: "50+",
          retentionRate: "98%",
          foundingDate: "2019",
          areaServed: "10+ countries",
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-8">
          {dict.about.title}
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-[#cccccc]">
          {dict.about.text}
        </p>
      </div>
    </main>
  );
}
