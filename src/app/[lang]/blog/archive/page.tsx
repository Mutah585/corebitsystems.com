// src/app/[lang]/blog/archive/page.tsx

import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { getAllPostsPreview } from "@/lib/blog/mockPosts";
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);

  const title =
    locale === "ru"
      ? "Архив блога"
      : locale === "bg"
      ? "Архив на блога"
      : "Blog Archive";

  const description =
    locale === "ru"
      ? "Все статьи Corebit Systems по годам — удобный архив для навигации."
      : locale === "bg"
      ? "Всички статии на Corebit Systems по години — удобен архив."
      : "All Corebit Systems blog articles grouped by year — a convenient archive.";

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/archive`,
    title,
    description,
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * Helper: group posts by year
 * ------------------------------------------------------ */
interface YearEntry {
  year: string;
  count: number;
}

function buildYearArchive() {
  const posts = getAllPostsPreview();
  const map = new Map<string, number>();

  for (const p of posts) {
    const year = new Date(p.date).getFullYear().toString();
    map.set(year, (map.get(year) ?? 0) + 1);
  }

  const years: YearEntry[] = Array.from(map.entries())
    .map(([year, count]) => ({ year, count }))
    // последние годы — первыми
    .sort((a, b) => Number(b.year) - Number(a.year));

  return years;
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ArchivePage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);
  const years = buildYearArchive();

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog/archive`;

  /* --------------------------------------------
   * AUTO-BREADCRUMBS
   * -------------------------------------------- */
  const crumbs = await buildBreadcrumbs(
    locale,
    `/${locale}/blog/archive`,
    dict
  );

  /* --------------------------------------------
   * JSON-LD
   * -------------------------------------------- */
  const archiveTitle =
    locale === "ru"
      ? "Архив блога"
      : locale === "bg"
      ? "Архив на блога"
      : "Blog Archive";

  const archiveDescription =
    locale === "ru"
      ? "Все статьи Corebit Systems отсортированы по годам публикации."
      : locale === "bg"
      ? "Всички статии на Corebit Systems, подредени по години."
      : "All Corebit Systems articles organized by publication year.";

  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ? `${SEO_BASE.siteUrl}${c.href}` : pageUrl,
    })),
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: archiveTitle,
        description: archiveDescription,
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: locale,

        about: {
          "@type": "Thing",
          name: "Corebit Systems Blog Archive",
        },

        hasPart: years.map((y) => ({
          "@type": "WebPage",
          name:
            locale === "ru"
              ? `Архив за ${y.year} год`
              : locale === "bg"
              ? `Архив за ${y.year} г.`
              : `${y.year} Archive`,
          url: `${SEO_BASE.siteUrl}/${locale}/blog/archive/${y.year}`,
        })),
      },
    },
  });

  /* --------------------------------------------
   * Localized texts
   * -------------------------------------------- */
  const articlesWord =
    locale === "ru"
      ? "статей"
      : locale === "bg"
      ? "статии"
      : "articles";

  const headingText = archiveTitle;
  const subText =
    locale === "ru"
      ? "Все материалы блога, аккуратно разложенные по годам."
      : locale === "bg"
      ? "Всички материали от блога, подредени по години."
      : "All blog materials neatly grouped by year.";

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <main className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 pt-14 pb-28 relative">
        {/* Background glow */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-b
            from-[#00C2C2]/12 via-transparent to-transparent
            blur-3xl opacity-60
          "
        />

        {/* HEADER */}
        <header className="relative mb-14">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4">
            {headingText}
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-2xl leading-relaxed">
            {subText}
          </p>
        </header>

        {/* GRID OF YEAR CARDS — визуал как в tags */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {years.map((y) => (
            <Link
              key={y.year}
              href={`/${locale}/blog/archive/${y.year}`}
              className="
                group relative p-7 rounded-[28px] border border-white/10 
                bg-white/[0.02] backdrop-blur-xl overflow-hidden
                transition-all duration-700 ease-out

                hover:-translate-y-[6px]
                [transform-style:preserve-3d]
                hover:[transform:perspective(1100px)_rotateX(4deg)_rotateY(4deg)]
              "
            >
              {/* Shine sweep */}
              <div
                className="
                  absolute inset-0 pointer-events-none 
                  bg-gradient-to-br from-white/5 via-transparent to-transparent
                  opacity-0 group-hover:opacity-30
                  transition duration-700
                "
              />

              {/* Bottom hologram strip */}
              <div className="absolute bottom-0 inset-x-0 h-[36px] opacity-[0.25] group-hover:opacity-[0.45] transition-opacity duration-700 overflow-hidden rounded-b-[28px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Glow frame */}
              <div
                className="
                  absolute -inset-px rounded-[28px]
                  border border-[#00C2C2]/35 opacity-0 
                  group-hover:opacity-100
                  transition duration-[900ms]
                "
              />

              {/* CONTENT */}
              <div className="relative space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[22px] text-white font-light">
                    {y.year}
                  </span>

                  <span className="text-neutral-400 text-[15px]">
                    {y.count} {articlesWord}
                  </span>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

                <div className="flex justify-end">
                  <span
                    className="
                      inline-flex items-center gap-1 text-[13px]
                      text-neutral-500 group-hover:text-[#00C2C2]
                      transition-colors
                    "
                  >
                    {dict.blog.open} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
