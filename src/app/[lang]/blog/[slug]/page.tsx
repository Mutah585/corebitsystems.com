// src/app/[lang]/blog/[slug]/page.tsx
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import { getBlogPostBySlug } from "@/lib/blog/mockPosts";

interface PageProps {
  params: { lang: string; slug: string };
}

/* --------------------------------------------------------
 * Locale resolve
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const post = await getBlogPostBySlug(params.slug);

  if (!post) return {};

  const localized = post.localeData[locale];

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/${post.slug}`,
    title: localized.title,
    description: localized.description,
    type: "article", // включает Article JSON-LD и OG под статью
    ogAccent: "#00C2C2",
  });
}

/* --------------------------------------------------------
 * Page
 * ------------------------------------------------------ */
export default async function BlogArticlePage({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  const post = await getBlogPostBySlug(params.slug);
  if (!post) return notFound();

  const localized = post.localeData[locale];

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    lang: locale,
    path: `/${locale}/blog/${post.slug}`,
    title: localized.title,
    description: localized.description,
    type: "Article",
    article: {
      datePublished: post.date,
      readingTimeMinutes: post.readingTimeMinutes,
      tags: post.tags,
      cover: post.coverImage ?? post.coverVideo ?? null,
      author: "Corebit Systems",
    },
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.nav.blog, url: `/${locale}/blog` },
      { name: localized.title, url: `/${locale}/blog/${post.slug}` },
    ],
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      <article className="max-w-4xl mx-auto px-6 py-20">
        {/* COVER — если нужно */}
        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={localized.title}
            className="rounded-2xl mb-10 w-full"
          />
        )}

        <h1 className="text-4xl md:text-5xl font-light text-[#00C2C2] mb-6">
          {localized.title}
        </h1>

        <p className="text-neutral-400 text-lg mb-10">
          {localized.description}
        </p>

        {/* CONTENT */}
        <div
          className="prose prose-invert prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: localized.html }}
        />

        {/* TAGS */}
        <div className="mt-12 flex gap-3 flex-wrap">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="
                px-3 py-1 rounded-full border border-neutral-600/40 
                bg-neutral-900/70 text-neutral-400 text-xs uppercase tracking-wide
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </>
  );
}
