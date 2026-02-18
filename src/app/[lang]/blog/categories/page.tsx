// src/app/[lang]/blog/categories/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SeoHead, StructuredData } from "@/seo/SeoHead";

import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import { fetchCategoriesWithCounts } from "@/lib/strapi/categories";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO Metadata
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);

  return generateSeo({
    lang,
    path: `/${lang}/blog/categories`,

    title:
      lang === "ru"
        ? "Категории блога"
        : lang === "bg"
        ? "Категории"
        : "Blog Categories",

    description:
      lang === "ru"
        ? "Все категории статей блога."
        : lang === "bg"
        ? "Всички категории в блога."
        : "Browse all blog categories.",

    ogTag: "blog",
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE — Categories Index
 * ------------------------------------------------------ */
export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);

  const dict = await getDictionary(lang);

  /* --------------------------------------------------------
   * DATA (Strapi)
   * ------------------------------------------------------ */
  const categories = await fetchCategoriesWithCounts(lang);

  if (!categories.length) return notFound();

  const pageUrl = `${SEO_BASE.siteUrl}/${lang}/blog/categories`;

  /* --------------------------------------------------------
   * AUTO-BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(
    lang,
    `/${lang}/blog/categories`,
    dict
  );

  /* --------------------------------------------------------
   * JSON-LD (strict, valid)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? pageUrl,
    })),

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name:
          lang === "ru"
            ? "Категории блога"
            : lang === "bg"
            ? "Категории"
            : "Blog Categories",
        description:
          lang === "ru"
            ? "Все категории статей блога."
            : lang === "bg"
            ? "Всички категории в блога."
            : "Browse all blog categories.",
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: lang,

        about: {
          "@type": "Thing",
          name: "Blog Categories Collection",
        },

        hasPart: categories.map((c) => ({
          "@type": "WebPage",
          name: c.name,
          url: `${SEO_BASE.siteUrl}/${lang}/blog/category/${c.slug}`,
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

      {/* MAIN CONTENT */}
      <div
        className="
          relative min-h-screen
          pt-24 pb-32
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
            {lang === "ru"
              ? "Категории"
              : lang === "bg"
              ? "Категории"
              : "Categories"}
          </h1>

          <p
            className="
              text-neutral-300
              text-lg md:text-xl
              mt-4 max-w-2xl leading-relaxed
            "
          >
            {lang === "ru"
              ? "Все категории статей блога"
              : lang === "bg"
              ? "Всички категории в блога"
              : "All blog categories"}
          </p>
        </header>

        {/* GRID OF CATEGORY CARDS */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${lang}/blog/category/${c.slug}`}
              className="
                group relative p-7 rounded-[28px] border border-white/10 
                bg-white/[0.02] backdrop-blur-xl overflow-hidden
                transition-all duration-700 ease-out
                hover:-translate-y-[6px]
                [transform-style:preserve-3d]
                hover:[transform:perspective(1100px)_rotateX(4deg)_rotateY(4deg)]
              "
            >
              <div
                className="
                  absolute inset-0 pointer-events-none
                  bg-gradient-to-br from-white/5 via-transparent to-transparent
                  opacity-0 group-hover:opacity-30
                  transition duration-700
                "
              />

              <div className="relative space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[22px] text-white font-light">
                    {c.name}
                  </span>

                  <span className="text-neutral-400 text-[15px]">
                    {c.count} {dict.blog.articlesLower}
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
      </div>
    </>
  );
}
