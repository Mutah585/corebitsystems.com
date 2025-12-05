// src/app/[lang]/sitemap/page.tsx
import Link from "next/link";
import type { Metadata } from "next";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale as AppLocale } from "@/lib/i18n";

import {
  servicesData,
  slugifyItem,
  type ServiceItemKey,
  type ServiceSlug,
} from "@/lib/services";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import type { Dictionary } from "@/types/i18n";

/* ----------------------------------------------------
 * Locale resolver
 * ---------------------------------------------------- */
function getLocale(lang: string): AppLocale {
  return locales.includes(lang as AppLocale)
    ? (lang as AppLocale)
    : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* ----------------------------------------------------
 * SEO metadata
 * ---------------------------------------------------- */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const validatedLang = getLocale(lang);

  const dict = await getDictionary(validatedLang);

  return generateSeo({
    lang: validatedLang,
    path: `/${validatedLang}/sitemap`,
    title: dict.sitemap.title,
    description: dict.sitemap.title,
    ogAccent: "sitemap",
  });
}

/* ----------------------------------------------------
 * Helpers
 * ---------------------------------------------------- */
function getServiceLabel(
  dict: Dictionary,
  key: ServiceItemKey,
  fallback: string
): string {
  return dict.services.serviceItems[key] ?? fallback;
}

function getServiceTitle(
  dict: Dictionary,
  slug: ServiceSlug,
  fallback: string
): string {
  return dict.services.serviceTitles[slug] ?? fallback;
}

/* ----------------------------------------------------
 * PAGE
 * ---------------------------------------------------- */
export default async function SitemapPage({ params }: PageProps) {
  const { lang } = await params;
  const validatedLang = getLocale(lang);
  const dict = await getDictionary(validatedLang);

  /* Static pages */
  const staticPages = [
    { name: dict.sitemap.home, url: `/${validatedLang}` },
    { name: dict.sitemap.about, url: `/${validatedLang}/about` },
    { name: dict.footer.navList.projects, url: `/${validatedLang}/projects` },
    { name: dict.sitemap.contact, url: `/${validatedLang}/contact` },
    { name: dict.sitemap.privacy, url: `/${validatedLang}/privacy` },
    { name: dict.sitemap.terms, url: `/${validatedLang}/terms` },
    { name: dict.sitemap.cookie, url: `/${validatedLang}/cookie-policy` },
    { name: dict.sitemap.sitemap, url: `/${validatedLang}/sitemap` },
  ];

  /* Services + items */
  const servicesPages = Object.entries(servicesData).flatMap(
    ([slug, service]) => {
      const typedSlug = slug as ServiceSlug;
      const baseUrl = `/${validatedLang}/services/${typedSlug}`;

      const items = service.pricing.flatMap((category) =>
        category.items.map((item) => ({
          name: getServiceLabel(dict, item.name as ServiceItemKey, item.name),
          url: `${baseUrl}/${slugifyItem(item.name)}`,
        }))
      );

      return [
        {
          name: getServiceTitle(dict, typedSlug, service.title),
          url: baseUrl,
        },
        ...items,
      ];
    }
  );

  /* Projects (placeholder) */
  const projectsPages: { name: string; url: string }[] = [];

  /* ----------------------------------------------------
   * Breadcrumbs V10 — strict JSON-LD version
   * ---------------------------------------------------- */
  const rawCrumbs = [
    { label: dict.nav.home, href: `/${validatedLang}` },
    { label: dict.sitemap.title, href: `/${validatedLang}/sitemap` },
  ];

  const jsonBreadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: `${SEO_BASE.siteUrl}${c.href}`, // strict absolute URL for JSON-LD
  }));

  /* ----------------------------------------------------
   * JSON-LD entities for sitemap
   * ---------------------------------------------------- */
  const navigationEntities = [
    ...staticPages,
    ...servicesPages,
    ...projectsPages,
  ].map((page) => ({
    "@type": "SiteNavigationElement",
    name: page.name,
    url: `${SEO_BASE.siteUrl}${page.url}`,
  }));

  /* ----------------------------------------------------
   * buildAllJsonLd V8/V10
   * ---------------------------------------------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: true,

    breadcrumbs: jsonBreadcrumbs,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.sitemap.title,
        description: dict.sitemap.title,
        url: `${SEO_BASE.siteUrl}/${validatedLang}/sitemap`,
        inLanguage: validatedLang,

        datePublished: "2023-01-01",
        dateModified: new Date().toISOString(),

        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        mainEntity: navigationEntities,
      },
    },
  });

  /* ----------------------------------------------------
   * RENDER
   * ---------------------------------------------------- */
  return (
    <main className="min-h-screen bg-corebit-dark text-[#ededed] px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.sitemap.title}
        </h1>

        <ul className="space-y-6 text-lg">
          {/* Static pages */}
          {staticPages.map((item) => (
            <li key={item.url}>
              <Link
                href={item.url}
                className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
              >
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full" />
                {item.name}
              </Link>
            </li>
          ))}

          {/* Services */}
          <li>
            <Link
              href={`/${validatedLang}/services`}
              className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
            >
              <div className="w-2 h-2 bg-[#00C2C2] rounded-full" />
              {dict.sitemap.services}
            </Link>

            <ul className="ml-6 mt-2 space-y-3 text-sm text-[#cccccc]">
              {Object.entries(servicesData).map(([slug, service]) => {
                const typedSlug = slug as ServiceSlug;

                return (
                  <li key={typedSlug}>
                    <Link
                      href={`/${validatedLang}/services/${typedSlug}`}
                      className="flex items-center gap-2 hover:text-[#00C2C2] transition-colors"
                    >
                      <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full" />
                      {getServiceTitle(dict, typedSlug, service.title)}
                    </Link>

                    <ul className="ml-6 mt-1 space-y-1 text-xs text-[#999999]">
                      {service.pricing.flatMap((category) =>
                        category.items.map((item) => {
                          const itemSlug = slugifyItem(item.name);
                          const label = getServiceLabel(
                            dict,
                            item.name as ServiceItemKey,
                            item.name
                          );

                          return (
                            <li key={item.name}>
                              <Link
                                href={`/${validatedLang}/services/${typedSlug}/${itemSlug}`}
                                className="hover:text-[#00C2C2] transition-colors"
                              >
                                {label}
                              </Link>
                            </li>
                          );
                        })
                      )}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </li>

          {/* Projects placeholder */}
          <li>
            <span className="flex items-center gap-3 text-[#aaaaaa]">
              <div className="w-2 h-2 bg-[#444]/70 rounded-full" />
              {dict.sitemap.projects}
            </span>

            {!projectsPages.length && (
              <p className="ml-6 mt-1 text-xs text-[#666] italic">
                {"noProjectsYet" in dict.sitemap
                  ? (dict.sitemap as Record<"noProjectsYet", string>)
                      .noProjectsYet
                  : "No projects yet"}
              </p>
            )}
          </li>
        </ul>

        <p className="mt-12 text-sm text-[#cccccc] text-center">
          {dict.sitemap.xml}:{" "}
          <a
            href="/sitemap.xml"
            className="text-[#00C2C2] underline"
            target="_blank"
            rel="noopener"
          >
            /sitemap.xml
          </a>
        </p>
      </div>
    </main>
  );
}
