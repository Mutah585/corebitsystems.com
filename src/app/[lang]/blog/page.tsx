// src/app/[lang]/blog/page.tsx

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import BlogSection from "@/components/blog/BlogSection";
import BlogCategoryFilter from "@/components/blog/BlogCategoryFilter";

import { getAllPostsPreview, getAllCategories } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

interface PageProps {
  params: { lang: string };
  searchParams?: { category?: string };
}

/* Locale resolver */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* SEO */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog`,
    title: dict.blog.title,
    description: dict.blog.description,
    ogAccent: "#00C2C2",
  });
}

/* PAGE */
export default async function BlogIndexPage({ params, searchParams }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  const ui = blogUI[locale];

  const category = searchParams?.category || null;

  const allPosts = getAllPostsPreview();
  const categories = getAllCategories();

  const filteredPosts = category
    ? allPosts.filter((p) => p.category === category)
    : allPosts;

  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.blog.title, url: `/${locale}/blog` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        name: dict.blog.title,
        description: dict.blog.description,
        url: `https://corebitsystems.com/${locale}/blog`,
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
        {/* HEADER */}
        <div className="mb-14">
          <h1 className="text-6xl font-light tracking-tight text-[#00C2C2]">
            {ui.section.title}
          </h1>
          <p className="text-neutral-300 text-lg mt-4 max-w-2xl">
            {ui.section.subtitle}
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <BlogCategoryFilter
          categories={categories}
          activeCategory={category}
          locale={locale}
        />

        {/* POSTS */}
        <BlogSection posts={filteredPosts} locale={locale} />
      </div>
    </>
  );
}
