// src/app/[lang]/blog/archive/[year]/[month]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

import {
  getAllPostsPreview,
  type BlogPostPreview,
} from "@/lib/blog/mockPosts";

import BlogCard from "@/components/blog/BlogCard";
import Breadcrumbs from "@/components/Breadcrumbs";

import { generateSeo } from "@/seo/generateSeo";
import { SeoHead } from "@/seo/SeoHead";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";
import { blogUI } from "@/components/blog/blogUI";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  const l = lang.split("-")[0] as Locale;
  return locales.includes(l) ? l : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; year: string; month: string }>;
}) {
  const { lang, year, month } = await props.params;
  const locale = resolveLocale(lang);

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/archive/${year}/${month}`,
    title: `Archive: ${month}.${year}`,
    description: `Articles published in ${month}.${year}`,
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ArchiveMonthPage(props: {
  params: Promise<{ lang: string; year: string; month: string }>;
}) {
  const { lang, year, month } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  const all = getAllPostsPreview();

  /* ------------------------
     Фильтруем по году и месяцу
     ------------------------ */
  const filtered: BlogPostPreview[] = all.filter((p) => {
    const d = new Date(p.date);
    return (
      d.getFullYear() === Number(year) &&
      d.getMonth() + 1 === Number(month)
    );
  });

  if (filtered.length === 0) {
    // Если нет статей — рендерим empty state
    return (
      <>
        <SeoHead />

        <div className="max-w-4xl mx-auto px-6 pt-24 pb-32 text-center">
          <h1 className="text-4xl font-light text-white mb-6">
            {dict.blog.emptyArchive}
          </h1>

          <p className="text-neutral-400 mb-10 text-lg">
            {year}/{month}
          </p>

          <Link
            href={`/${locale}/blog/archive`}
            className="text-[#00C2C2] hover:text-[#00E2E2] transition text-lg"
          >
            ← {dict.blog.backToBlog}
          </Link>
        </div>
      </>
    );
  }

  /* Build breadcrumbs */
  const crumbs = await buildBreadcrumbs(
    locale,
    `/${locale}/blog/archive/${year}/${month}`,
    dict
  );

  return (
    <>
      <SeoHead />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 space-y-14">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-3">
            {dict.blog.archive}: {year}/{month}
          </h1>
          <p className="text-neutral-400 text-lg">
            {filtered.length} {dict.blog.articlesLower}
          </p>
        </div>

        {/* Grid of posts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((post, i) => (
            <BlogCard key={post.slug} post={post} locale={locale} index={i} />
          ))}
        </div>

        <div className="text-center pt-10">
          <Link
            href={`/${locale}/blog/archive/${year}`}
            className="text-[#00C2C2] hover:text-[#00E2E2] text-lg transition"
          >
            ← {dict.blog.archiveByYear}
          </Link>
        </div>
      </div>
    </>
  );
}
