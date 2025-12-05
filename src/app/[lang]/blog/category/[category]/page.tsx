// src/app/[lang]/blog/category/[category]/page.tsx

import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import BlogSection from "@/components/blog/BlogSection";
import { getPostsByCategory } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

interface PageProps {
  params: { lang: string; category: string };
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* SEO */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const category = params.category;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/category/${category}`,
    title: `${category}`,
    description: `Articles related to ${category}`,
    ogAccent: "#00C2C2",
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  const category = params.category;
  const posts = getPostsByCategory(category);

  if (!posts.length) return notFound();

  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.blog.title, url: `/${locale}/blog` },
      { name: category, url: `/${locale}/blog/category/${category}` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        name: `Category: ${category}`,
        description: `Articles related to ${category}`,
        url: `https://corebitsystems.com/${locale}/blog/category/${category}`,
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
          {category}
        </h1>

        <BlogSection posts={posts} locale={locale} />
      </div>
    </>
  );
}
