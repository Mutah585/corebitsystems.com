import Link from "next/link";

import { getCategoriesWithCounts } from "@/lib/blog/mockPosts";
import { getDictionary } from "@/lib/dictionary";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SeoHead, StructuredData } from "@/seo/SeoHead";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface PageProps {
  params: { lang: string };
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO Metadata
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const lang = resolveLocale(params.lang);

  return generateSeo({
    lang,
    path: `/${lang}/blog/categories`,
    title: "Blog Categories",
    description: "Browse all blog categories.",
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE — Categories Index
 * ------------------------------------------------------ */
export default async function CategoriesPage({ params }: PageProps) {
  const lang = resolveLocale(params.lang);
  const dict = await getDictionary(lang);

  const categories = getCategoriesWithCounts();
  const pageUrl = `${SEO_BASE.siteUrl}/${lang}/blog/categories`;

  /* --------------------------------------------------------
   * AUTO-BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = buildBreadcrumbs(
    lang,
    `/${lang}/blog/categories`,
    dict
  );

  /* --------------------------------------------------------
   * JSON-LD (auto breadcrumbs)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? pageUrl,
    })),

    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.blog.title,
        description: dict.blog.description,
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: lang,
      },
    },
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 relative z-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div
        className="
          relative min-h-screen
          pt-24 pb-32
          max-w-7xl mx-auto
          px-6 lg:px-10
        "
      >
        {/* BACKGROUND NEON GLOW */}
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
            {dict.blog.title}
          </h1>

          <p
            className="
              text-neutral-300
              text-lg md:text-xl
              mt-4 max-w-2xl leading-relaxed
            "
          >
            {dict.blog.description}
          </p>
        </header>

        {/* GRID OF CATEGORIES */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((c) => (
            <Link
              key={c.category}
              href={`/${lang}/blog/category/${c.category}`}
              className="
                group p-6 rounded-2xl 
                border border-white/10 
                bg-white/[0.04] backdrop-blur-xl 
                shadow-[0_10px_35px_rgba(0,0,0,0.35)]
                hover:border-[#00C2C2]/60 hover:shadow-[0_15px_45px_rgba(0,194,194,0.35)]
                transition-all duration-300
              "
            >
              <h2
                className="
                  text-2xl font-light
                  text-white
                  group-hover:text-[#00C2C2]
                  transition-colors duration-300
                "
              >
                {c.category}
              </h2>

              <p className="text-neutral-400 mt-3 text-sm">
                {c.count}{" "}
                {lang === "ru"
                  ? "статей"
                  : lang === "bg"
                  ? "статии"
                  : "articles"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
