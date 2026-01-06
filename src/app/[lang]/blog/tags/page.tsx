// src/app/[lang]/blog/tags/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { fetchTagsWithCount } from "@/lib/strapi/tags";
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
      ? "Теги блога"
      : locale === "bg"
      ? "Тагове в блога"
      : "Blog Tags";

  const description =
    locale === "ru"
      ? "Все теги и темы, используемые в блоге Corebit Systems."
      : locale === "bg"
      ? "Всички тагове и теми, използвани в блога на Corebit Systems."
      : "Browse all tags and topics in the Corebit Systems Blog.";

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/tags`,
    title,
    description,
    ogAccent: "blog",
    ogTag: "tags",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function TagsPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  /* --------------------------------------------------------
   * DATA (Strapi)
   * ------------------------------------------------------ */
  const tags = await fetchTagsWithCount(locale);

  if (!tags.length) return notFound();

  const sortedTags = [...tags].sort((a, b) => a.name.localeCompare(b.name));

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog/tags`;

  /* --------------------------------------------------------
   * BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(
  locale,
  `/${locale}/blog/tags`,
  dict,
  {
    blogTagsTitle: dict.blog.allTags,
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
        name: dict.blog.allTags,
        description:
          dict.blog.description ||
          "Browse all tags used in the Corebit Systems Blog.",
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: locale,

        about: {
          "@type": "Thing",
          name: "Blog Tags Index",
        },

        hasPart: sortedTags.map((tag) => ({
          "@type": "WebPage",
          name: `#${tag.name}`,
          url: `${SEO_BASE.siteUrl}/${locale}/blog/tag/${tag.slug}`,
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
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-28">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-14">
          {dict.blog.allTags}
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedTags.map((tag) => (
            <Link
              key={tag.slug}
              href={`/${locale}/blog/tag/${tag.slug}`}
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
                <div className="flex justify-between items-center gap-3">
                  {/* TAG NAME */}
                  <span className="text-[20px] text-white font-light">
                    #{tag.name}
                  </span>

                  {/* COUNT BADGE */}
                  <span
                    className="
        inline-flex items-center px-2 py-0.5
        text-[12px] rounded-full
        border border-white/15
        text-white/60
        group-hover:border-[#00C2C2]/50
        group-hover:text-[#00C2C2]
        transition-colors
      "
                  >
                    {tag.count}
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
