// src/app/[lang]/privacy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/StructuredData";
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
 * Dynamic SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/privacy`,
    title: dict.privacyPolicy.title,
    description: dict.privacyPolicy.sections.introduction.text,
  });
}

/* --------------------------------------------------------
 * PRIVACY POLICY PAGE
 * ------------------------------------------------------ */
export default async function PrivacyPolicyPage({ params }: PageProps) {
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
      { name: dict.privacyPolicy.title, url: `/${locale}/privacy` },
    ],
    specific: {
      kind: "article",
      data: {
        headline: dict.privacyPolicy.title,
        description: dict.privacyPolicy.sections.introduction.text,
        image: ["/og-corebit.jpg"],
        author: { name: "Corebit Systems" },
        datePublished: "2024-01-01",
        dateModified: new Date().toISOString(),
        url: `https://corebitsystems.com/${locale}/privacy`,
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.privacyPolicy.title}
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {/* Introduction */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.introduction.title}
            </h2>
            <p>{dict.privacyPolicy.sections.introduction.text}</p>
          </section>

          {/* Data collected */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataCollected.title}
            </h2>

            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataCollected.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data usage */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataUsage.title}
            </h2>

            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataUsage.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data protection */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataProtection.title}
            </h2>
            <p>{dict.privacyPolicy.sections.dataProtection.text}</p>
          </section>

          {/* Rights */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.rights.title}
            </h2>
            <p>
              {dict.privacyPolicy.sections.rights.text}{" "}
              <Link href="mailto:info@corebitsystems.com" className="text-[#00C2C2] underline">
                info@corebitsystems.com
              </Link>
              .
            </p>
          </section>

          {/* Updates */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.updates.title}
            </h2>
            <p>{dict.privacyPolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.privacyPolicy.sections.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}
