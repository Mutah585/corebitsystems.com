// src/app/[lang]/blog/categories/page.tsx
import { getCategoriesWithCounts } from "@/lib/blog/mockPosts";
import { getDictionary } from "@/lib/dictionary";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: { lang: string };
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const lang = resolveLocale(params.lang);

  return generateSeo({
    lang,
    path: `/${lang}/blog/categories`,
    title: "Blog Categories",
    description: "Browse all blog categories.",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function CategoriesPage({ params }: PageProps) {
  const lang = resolveLocale(params.lang);
  const dict = await getDictionary(lang);

  const categories = getCategoriesWithCounts();

  const pageUrl = `${SEO_BASE.siteUrl}/${lang}/blog/categories`;

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${lang}` },
      { name: dict.nav.blog, url: `/${lang}/blog` },
      { name: "Categories", url: `/${lang}/blog/categories` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: "Blog Categories",
        description: "Browse all blog categories.",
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

      <div className="min-h-screen pt-24 max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-light text-[#00C2C2] mb-12">
          Categories
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((c) => (
            <a
              key={c.category}
              href={`/${lang}/blog/category/${c.category}`}
              className="
                group p-6 rounded-2xl border border-white/10 
                bg-white/[0.04] backdrop-blur-xl shadow-[0_0_20px_rgba(0,0,0,0.3)]
                hover:border-[#00C2C2]/60 hover:shadow-[0_0_25px_rgba(0,194,194,0.4)]
                transition-all duration-300
              "
            >
              <h2 className="text-2xl font-light text-white group-hover:text-[#00C2C2] transition">
                {c.category}
              </h2>
              <p className="text-neutral-400 mt-2 text-sm">
                {c.count} articles
              </p>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
