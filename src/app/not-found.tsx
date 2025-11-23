// src/app/not-found.tsx
import Link from "next/link";
import { headers } from "next/headers";

import NotFound404Icon from "@/components/icons/NotFoundIcon";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { generateSeo } from "@/seo/generateSeo";

/* --------------------------------------------------------
 * Определяем язык (await обязательный в not-found.tsx)
 * ------------------------------------------------------ */
async function detectLocale(): Promise<Locale> {
  const h = await headers(); // ← TS требует await в not-found.tsx
  const accept = h.get("accept-language");

  if (!accept) return defaultLocale;

  const raw =
    accept.split(",")[0]?.split("-")[0]?.toLowerCase() || "";

  return locales.includes(raw as Locale)
    ? (raw as Locale)
    : defaultLocale;
}

/* --------------------------------------------------------
 * SEO для 404 страницы (динамическое)
 * ------------------------------------------------------ */
export async function generateMetadata() {
  const lang = await detectLocale();
  const dict = await getDictionary(lang);

  return generateSeo({
    lang,
    path: "/404",
    title: dict.notFound.title,
    description: dict.notFound.descriptionMeta,
  });
}

/* --------------------------------------------------------
 * Страница 404
 * ------------------------------------------------------ */
export default async function NotFound() {
  const lang = await detectLocale();
  const dict = await getDictionary(lang);

  // JSON-LD строго валидный
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "404 — Not Found", url: "/404" },
    ],
    specific: { kind: "none" },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-xl text-center space-y-8">
        <div className="animate-bounce">
          <NotFound404Icon className="mx-auto w-32 h-32 text-[#00C2C2] drop-shadow-xl" />
        </div>

        <p className="text-corebit-gray text-lg sm:text-xl leading-relaxed">
          {dict.notFound.description}
        </p>

        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-[#00C2C2] to-[#009999]
                     text-black font-bold px-8 py-4 rounded-lg
                     hover:shadow-2xl hover:shadow-[#00C2C2]/40
                     transition-all duration-300 transform hover:scale-105
                     uppercase tracking-widest text-sm"
        >
          {dict.notFound.button}
        </Link>
      </div>
    </main>
  );
}
