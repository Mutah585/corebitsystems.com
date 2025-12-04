// src/app/[lang]/about/page.tsx

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { buildBreadcrumbsFromPath } from "@/seo/breadcrumbs";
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
 * SEO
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
 * PAGE
 * ------------------------------------------------------ */
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);
  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/about`;

  /* --------------------------------------------------------
   * Breadcrumbs V8 — автогенерация: /en/about → [Home, About]
   * ------------------------------------------------------ */
  const breadcrumbs = buildBreadcrumbsFromPath(`/${locale}/about`);

  /* --------------------------------------------------------
   * JSON-LD — WebPage + Organization context
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "AboutPage",
        name: dict.about.title,
        description: dict.about.text,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        about: {
          "@type": "Organization",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
          foundingDate: "2019",
          // TODO: заменить на реальные значения, мы обсуждали это позже
          numberOfEmployees: "1",
          areaServed: ["Worldwide"],
          knowsAbout: [
            "Web Development",
            "Mobile App Development",
            "AI & Automation",
            "Cloud Architecture",
          ],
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

        <p className="text-lg sm:text-xl leading-relaxed text-[#cccccc] whitespace-pre-line">
          {dict.about.text}
        </p>
      </div>
    </main>
  );
}
