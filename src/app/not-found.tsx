// src/app/not-found.tsx
import Link from "next/link";
import Script from "next/script";
import { headers } from "next/headers";
import type { Metadata } from "next";
import NotFound404Icon from "@/components/icons/NotFoundIcon";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/i18n";

async function getLocaleFromHeaders(): Promise<Locale> {
  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language");
  if (!acceptLanguage) return defaultLocale;
  const lang = acceptLanguage.split(",")[0].split("-")[0].toLowerCase();
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromHeaders();
  const dict = (await getDictionary(locale)) as Dictionary;
  return {
    title: dict.notFound?.title,
    description: dict.notFound?.descriptionMeta,
    metadataBase: new URL("https://corebitsystems.com"),
  };
}

export default async function NotFound() {
  const lang = await getLocaleFromHeaders();
  const dict = (await getDictionary(lang)) as Dictionary;

  return (
    <main className="min-h-screen bg-[#0F0F0F] text-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* ✅ JSON-LD для 404 */}
      <Script
        id="jsonld-404"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            additionalType: "https://schema.org/ErrorPage",
            name: dict.notFound?.title,
            url: "https://corebitsystems.com/404",
            inLanguage: lang,
            description: dict.notFound?.description,
            dateModified: new Date().toISOString(),
            publisher: {
              "@type": "Organization",
              name: "Corebit Systems",
              url: "https://corebitsystems.com",
            },
          }),
        }}
      />

      <div className="max-w-xl text-center space-y-8">
        <div className="animate-bounce">
          <NotFound404Icon className="mx-auto w-32 h-32 text-[#00C2C2] drop-shadow-xl" />
        </div>

        <p className="text-[#cccccc] text-lg sm:text-xl leading-relaxed">
          {dict.notFound?.description}
        </p>

        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-[#00C2C2] to-[#00a8a8]
                     text-black font-bold px-8 py-4 rounded-lg
                     hover:shadow-2xl hover:shadow-[#00C2C2]/40
                     transition-all duration-300 transform hover:scale-105
                     uppercase tracking-widest text-sm"
        >
          {dict.notFound?.button}
        </Link>
      </div>
    </main>
  );
}
