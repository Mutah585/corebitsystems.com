// src/app/[lang]/blog/page.tsx
import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import BlogSection from "@/components/blog/BlogSection";
import { getAllBlogPostsPreview } from "@/lib/blog/mockPosts";

interface PageProps {
  params: { lang: string };
}

/* --------------------------------------------------------
 * Normalize locale
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog`,
    title:
      locale === "ru"
        ? "Блог Corebit Systems"
        : locale === "bg"
        ? "Блог Corebit Systems"
        : "Corebit Systems Blog",
    description:
      dict.blog?.description ??
      "Insights, engineering principles and case studies from Corebit Systems.",
    type: "blog", // подключает BlogPage JSON-LD и корректный OG
  });
}

/* --------------------------------------------------------
 * Page
 * ------------------------------------------------------ */
export default async function BlogIndexPage({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);

  const posts = await getAllBlogPostsPreview();

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    lang: locale,
    path: `/${locale}/blog`,
    title:
      locale === "ru"
        ? "Блог Corebit Systems"
        : locale === "bg"
        ? "Блог Corebit Systems"
        : "Corebit Systems Blog",
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.nav.blog, url: `/${locale}/blog` },
    ],
    type: "WebPage",
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      <div className="min-h-screen pt-20">
        <BlogSection posts={posts} locale={locale} />
      </div>
    </>
  );
}
