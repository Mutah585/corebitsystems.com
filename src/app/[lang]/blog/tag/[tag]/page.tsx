// src/app/[lang]/blog/tag/[tag]/page.tsx

import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import BlogSection from "@/components/blog/BlogSection";
import { getPostsByTag } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

interface PageProps {
  params: { lang: string; tag: string };
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* SEO */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const tag = params.tag;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/tag/${tag}`,
    title: `#${tag}`,
    description: `Articles tagged with ${tag}`,
    ogAccent: "#00C2C2",
  });
}

export default async function TagPage({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  const tag = params.tag;
  const posts = getPostsByTag(tag);
  const ui = blogUI[locale];

  if (!posts.length) return notFound();

  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.blog.title, url: `/${locale}/blog` },
      { name: "#" + tag, url: `/${locale}/blog/tag/${tag}` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        name: `Tag: ${tag}`,
        description: `Articles tagged with ${tag}`,
        url: `https://corebitsystems.com/${locale}/blog/tag/${tag}`,
        dateModified: new Date().toISOString(),
        inLanguage: locale,
      },
    },
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      <div className="min-h-screen pt-24 max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-5xl font-light text-[#00C2C2] mb-10">
          #{tag}
        </h1>

        <BlogSection posts={posts} locale={locale} />
      </div>
    </>
  );
}
