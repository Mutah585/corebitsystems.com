// src/app/[lang]/blog/archive/[year]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

import { getAllPostsPreview } from "@/lib/blog/mockPosts";
import { getCoverV3 } from "@/lib/blog/getCoverV3";

import { SeoHead } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";

/* -------------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------------- */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale;
  return locales.includes(short) ? short : defaultLocale;
}

/* -------------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------------- */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await props.params;
  const resolved = resolveLocale(lang);

  return generateSeo({
    lang: resolved,
    path: `/${resolved}/blog/archive/${year}`,
    title: `Archive ${year}`,
    description: `All articles for ${year}`,
    ogTag: "archive",
  });
}

/* -------------------------------------------------------------
 * PAGE
 * ------------------------------------------------------------- */
export default async function YearArchivePage(props: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await props.params;
  const resolvedLang = resolveLocale(lang);

  const dict = await getDictionary(resolvedLang);

  const all = getAllPostsPreview();

  const postsForYear = all.filter((p) =>
    p.date.startsWith(String(year))
  );

  if (postsForYear.length === 0) {
    return notFound();
  }

  return (
    <>
      <SeoHead />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-10">
          {dict.blog.archive} — {year}
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {postsForYear.map((post) => {
            const coverData = getCoverV3({
              manualCover: post.manualCover,
              coverImage: post.coverImage,
              coverOg: post.coverOg,
              category: post.category,
            });

            const localized = post.localeData[resolvedLang];

            return (
              <Link
                key={post.slug}
                href={`/${resolvedLang}/blog/${post.slug}`}
                className="
                  group block rounded-3xl p-4 
                  bg-white/[0.03] border border-white/10
                  hover:bg-white/[0.06] transition duration-300
                "
              >
                {/* COVER */}
                <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-4">
                  {coverData.type === "image" ? (
                    <img
                      src={coverData.value}
                      alt={localized.title}
                      className="w-full h-full object-cover object-center 
                                 saturate-[1.15] contrast-[1.08]"
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ background: coverData.value }}
                    />
                  )}
                </div>

                {/* TEXT */}
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-wide text-[#00C2C2]">
                    {post.category}
                  </span>

                  <h3 className="text-lg text-white font-light leading-tight group-hover:text-[#00E2E2] transition">
                    {localized.title}
                  </h3>

                  <p className="text-neutral-400 text-sm line-clamp-2">
                    {localized.description}
                  </p>

                  <span className="inline-block pt-2 text-[#00C2C2] text-xs tracking-wide">
                    {dict.blog.open} →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
