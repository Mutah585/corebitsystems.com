// src/app/[lang]/sitemap/page.tsx
import Link from "next/link";
import type { Metadata } from "next";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale as AppLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildSitemapUiTree, type UiLink } from "@/seo/sitemap/ui";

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
function flattenLinks(tree: UiLink[]): UiLink[] {
  const out: UiLink[] = [];

  const walk = (nodes: UiLink[]) => {
    for (const node of nodes) {
      out.push({ name: node.name, url: node.url });
      if (node.children?.length) walk(node.children);
    }
  };

  walk(tree);
  return out;
}

function RenderTree({ nodes, level = 0 }: { nodes: UiLink[]; level?: number }) {
  return (
    <ul
      className={
        level === 0
          ? "space-y-6 text-lg"
          : "ml-6 mt-2 space-y-2 text-sm text-[#cccccc]"
      }
    >
      {nodes.map((node) => (
        <li key={node.url}>
          <Link
            href={node.url}
            className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
          >
            <div
              className={`rounded-full ${
                level === 0
                  ? "w-2 h-2 bg-[#00C2C2]"
                  : "w-1.5 h-1.5 bg-[#00C2C2]/80"
              }`}
            />
            {node.name}
          </Link>

          {node.children && (
            <RenderTree nodes={node.children} level={level + 1} />
          )}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------
 * PAGE
 * ---------------------------------------------------- */
export default async function SitemapPage({ params }: PageProps) {
  const { lang } = await params;
  const validatedLang = getLocale(lang);
  const dict = await getDictionary(validatedLang);

  /* ----------------------------------------------------
   * FULL AUTO TREE (ВСЁ, ЧТО ЕСТЬ НА САЙТЕ)
   * ---------------------------------------------------- */
  const tree = await buildSitemapUiTree(dict, validatedLang);

  /* ----------------------------------------------------
   * Breadcrumbs
   * ---------------------------------------------------- */
  const jsonBreadcrumbs: BreadcrumbItem[] = [
    {
      name: dict.nav.home,
      url: `${SEO_BASE.siteUrl}/${validatedLang}`,
    },
    {
      name: dict.sitemap.title,
      url: `${SEO_BASE.siteUrl}/${validatedLang}/sitemap`,
    },
  ];

  /* ----------------------------------------------------
   * JSON-LD navigation (AUTO, 100%)
   * ---------------------------------------------------- */
  const navigationEntities = flattenLinks(tree).map((page) => ({
    "@type": "SiteNavigationElement",
    name: page.name,
    url: `${SEO_BASE.siteUrl}${page.url}`,
  }));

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

        <RenderTree nodes={tree} />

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
