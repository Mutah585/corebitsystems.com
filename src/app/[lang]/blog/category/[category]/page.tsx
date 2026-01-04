// src/app/[lang]/blog/category/[category]/page.tsx

import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import BlogSection from "@/components/blog/BlogSection";
import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import { fetchPostsByCategory } from "@/lib/strapi/posts";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface PageProps {
  params: Promise<{ lang: string; category: string }>;
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata(props: PageProps) {
  const { lang, category } = await props.params;
  const locale = resolveLocale(lang);
  const decodedCategory = decodeURIComponent(category);

  const title =
    locale === "ru"
      ? `Категория: ${decodedCategory}`
      : locale === "bg"
      ? `Категория: ${decodedCategory}`
      : `Category: ${decodedCategory}`;

  const description =
    locale === "ru"
      ? `Статьи в категории «${decodedCategory}».`
      : locale === "bg"
      ? `Статии в категория „${decodedCategory}“.`
      : `Articles in category “${decodedCategory}”.`;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/category/${category}`,
    title,
    description,
    ogTag: decodedCategory,
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function CategoryPage(props: PageProps) {
  const { lang, category } = await props.params;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  const decodedCategory = decodeURIComponent(category);

  const { posts } = await fetchPostsByCategory(category, locale);

  if (!posts.length) return notFound();

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog/category/${category}`;

  /* --------------------------------------------------------
   * BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(
    locale,
    `/${locale}/blog/category/${category}`,
    dict,
    {
      blogCategoryTitle: decodedCategory,
    }
  );

  /* --------------------------------------------------------
   * JSON-LD (CollectionPage)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
  name: c.label,
  url: c.href
    ? `${SEO_BASE.siteUrl}${c.href}`
    : pageUrl,
})),

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: `Category: ${decodedCategory}`,
        description: `Articles related to ${decodedCategory}`,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        about: {
          "@type": "Thing",
          name: decodedCategory,
        },

        hasPart: posts.map((p) => ({
          "@type": "Article",
          name: p.title,
          url: `${SEO_BASE.siteUrl}/${locale}/blog/${p.slug}`,
        })),
      },
    },
  });

  /* --------------------------------------------------------
   * RENDER
   * ------------------------------------------------------ */
  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 relative z-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* PAGE CONTENT */}
      <div
        className="
          relative min-h-screen
          pt-20 pb-40
          max-w-7xl mx-auto
          px-6 lg:px-10
        "
      >
        {/* Background glow */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-b 
            from-[#00C2C2]/12 via-transparent to-transparent
            blur-3xl opacity-70
          "
        />

        {/* HEADER */}
        <header className="relative mb-14">
          <h1
            className="
              text-5xl md:text-6xl
              font-light tracking-tight
              text-[#00C2C2]
              drop-shadow-[0_0_20px_rgba(0,194,194,0.35)]
            "
          >
            {decodedCategory}
          </h1>

          <p
            className="
              text-neutral-300 
              text-lg md:text-xl
              mt-4 max-w-2xl leading-relaxed
            "
          >
            {locale === "ru"
              ? `Статьи в категории «${decodedCategory}»`
              : locale === "bg"
              ? `Статии в категория „${decodedCategory}“`
              : `Articles in category “${decodedCategory}”`}
          </p>
        </header>

        {/* POSTS */}
        <div className="relative">
          <BlogSection posts={posts} locale={locale} />
        </div>
      </div>
    </>
  );
}
