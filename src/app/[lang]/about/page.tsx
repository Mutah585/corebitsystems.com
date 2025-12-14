// src/app/[lang]/about/page.tsx

import Breadcrumbs from "@/components/Breadcrumbs";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";

import { buildBreadcrumbs } from "@/lib/breadcrumbs"; // ✅ новый движок
import { SEO_BASE } from "@/seo/config";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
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
 * PAGE — Auto Breadcrumbs (Engine V10)
 * ------------------------------------------------------ */
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const relativePath = `/${locale}/about`;
  const pageUrl = `${SEO_BASE.siteUrl}${relativePath}`;

  /* --------------------------------------------------------
   * Breadcrumbs V10 — один вызов
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const jsonBreadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
  name: c.label,
  url: c.href ?? pageUrl, // ← теперь ВСЕГДА string
}));

  const uiBreadcrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href,
  }));

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: jsonBreadcrumbs,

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

  /* --------------------------------------------------------
   * UI
   * ------------------------------------------------------ */
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative">
      <StructuredData jsonLd={jsonLd} />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto mb-10">
        <Breadcrumbs crumbs={uiBreadcrumbs} />
      </div>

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
