// src/app/[lang]/blog/tag/[tag]/page.tsx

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

import { fetchPostsByTag } from "@/lib/strapi/posts";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface PageProps {
  params: Promise<{ lang: string; tag: string }>;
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
  const { lang, tag } = await props.params;
  const locale = resolveLocale(lang);

  const title =
    locale === "ru"
      ? `Тег: ${tag}`
      : locale === "bg"
      ? `Таг: ${tag}`
      : `Tag: ${tag}`;

  const description =
    locale === "ru"
      ? `Статьи с тегом «${tag}».`
      : locale === "bg"
      ? `Статии с таг „${tag}“.`
      : `Articles tagged with “${tag}”.`;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/tag/${tag}`,
    title,
    description,
    ogTag: tag,
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function TagPage(props: PageProps) {
  const { lang, tag } = await props.params;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  /* --------------------------------------------------------
   * DATA (Strapi)
   * ------------------------------------------------------ */
  const { posts } = await fetchPostsByTag(tag, locale);

  if (!posts.length) return notFound();

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog/tag/${tag}`;

  /* --------------------------------------------------------
   * BREADCRUMBS
   * ------------------------------------------------------ */
  const decodedTag = decodeURIComponent(tag);

  const crumbs = await buildBreadcrumbs(
    locale,
    `/${locale}/blog/tag/${tag}`,
    dict,
    {
      blogTagTitle: decodedTag,
    }
  );

  /* --------------------------------------------------------
   * JSON-LD (CollectionPage)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ? `${SEO_BASE.siteUrl}${c.href}` : pageUrl,
    })),

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: `Tag: ${tag}`,
        description: `Articles tagged with ${tag}`,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        about: {
          "@type": "Thing",
          name: tag,
        },

        hasPart: posts.map((p) => ({
          "@type": "Article",
          name: p.title ?? "",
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
            from-[#00C2C2]/10 via-transparent to-transparent
            blur-3xl opacity-60
          "
        />

        {/* HEADER */}
        <header className="relative mb-14">
          <h1
            className="
              text-5xl md:text-6xl
              font-light tracking-tight
              text-[#00C2C2]
              drop-shadow-[0_0_22px_rgba(0,194,194,0.35)]
            "
          >
            #{tag}
          </h1>

          <p
            className="
              text-neutral-300 
              text-lg md:text-xl
              mt-4 max-w-2xl leading-relaxed
            "
          >
            {locale === "ru"
              ? `Статьи с тегом «${tag}»`
              : locale === "bg"
              ? `Статии с таг „${tag}“`
              : `Articles tagged with “${tag}”`}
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
