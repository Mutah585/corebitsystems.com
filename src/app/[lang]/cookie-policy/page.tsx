// src/app/[lang]/cookie-policy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/StructuredData";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO metadata (automatic)
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/cookie-policy`,
    title: dict.cookiePolicy.title,
    description: dict.cookiePolicy.sections.whatAreCookies.text,
  });
}

/* --------------------------------------------------------
 * COOKIE POLICY PAGE
 * ------------------------------------------------------ */
export default async function CookiePolicyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  /* Localized date */
  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date().toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: "Home", url: `/${locale}` },
      { name: dict.cookiePolicy.title, url: `/${locale}/cookie-policy` },
    ],
    specific: {
      kind: "article",
      data: {
        headline: dict.cookiePolicy.title,
        description: dict.cookiePolicy.sections.whatAreCookies.text,
        image: ["/og-corebit.jpg"],
        datePublished: "2024-01-01",
        author: { name: "Corebit Systems" },
        url: `https://corebitsystems.com/${locale}/cookie-policy`,
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.cookiePolicy.title}
        </h1>

        <div className="prose prose-invert max-w-none text-base sm:text-lg leading-relaxed text-[#cccccc] space-y-8">
          {/* What cookies are */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.whatAreCookies.title}
            </h2>
            <p>{dict.cookiePolicy.sections.whatAreCookies.text}</p>
          </section>

          {/* Types of cookies */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.types.title}
            </h2>

            <div className="space-y-4">
              {/* Essential */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.essentialTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.essential}</p>
              </div>

              {/* Analytical */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.analyticalTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.analytical}</p>
              </div>

              {/* Functional */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.functionalTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.functional}</p>
              </div>
            </div>
          </section>

          {/* Managing cookies */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.manage.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.manage.text}{" "}
              <Link
                href="https://www.aboutcookies.org"
                className="text-[#00C2C2] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                aboutcookies.org
              </Link>
              .
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.contact.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.contact.text}{" "}
              <Link
                href="mailto:info@corebitsystems.com"
                className="text-[#00C2C2] underline"
              >
                info@corebitsystems.com
              </Link>
              .
            </p>
          </section>

          {/* Updates */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.updates.title}
            </h2>
            <p>{dict.cookiePolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.cookiePolicy.sections.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}
