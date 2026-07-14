// src/app/[lang]/offices/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionWrapper from "@/components/layout/SectionWrapper";
import Breadcrumbs from "@/components/Breadcrumbs";
import { locations } from "@/data/locations";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

interface PageProps {
  params: Promise<{ lang: string }>;
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

const tHub = {
  en: {
    title: "Global Offices & IT Hubs",
    subtitle: "Select a city to discover localized IT consulting and high-performance software engineering.",
    remoteOfficeNote: "We operate remotely across these locations, coordinated from our central engineering office.",
    breadcrumbs: "Offices",
  },
  ru: {
    title: "Наши офисы и IT-хабы",
    subtitle: "Выберите город для просмотра локализованных услуг ИТ-консалтинга и разработки высоконагруженного ПО.",
    remoteOfficeNote: "Мы работаем удаленно по всем указанным локациям с координацией из нашего центрального офиса.",
    breadcrumbs: "Офисы",
  },
  bg: {
    title: "Глобални офиси и IT хъбове",
    subtitle: "Изберете град, за да намерите локализирани ИТ консултации и разработка на високопродуктивен софтуер.",
    remoteOfficeNote: "Работим дистанционно във всички изброени локации, координирани от нашия главен офис.",
    breadcrumbs: "Офиси",
  },
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const t = tHub[locale];

  return generateSeo({
    title: `${t.title} | Corebit Systems`,
    description: `${t.subtitle} ${t.remoteOfficeNote}`,
    path: `/${locale}/offices`,
    lang: locale,
  });
}

export default async function OfficesHubPage(props: PageProps) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);

  if (!locales.includes(locale)) {
    return notFound();
  }

  const t = tHub[locale];

  // Group locations by country names in current locale
  const grouped: Record<string, typeof locations> = {};
  for (const loc of locations) {
    const countryName = loc.country[locale];
    if (!grouped[countryName]) {
      grouped[countryName] = [];
    }
    grouped[countryName].push(loc);
  }

  // Sort countries alphabetically
  const countriesSorted = Object.keys(grouped).sort((a, b) =>
    a.localeCompare(b, locale)
  );

  const breadcrumbs = [
    { name: locale === "en" ? "Home" : locale === "ru" ? "Главная" : "Начало", url: `/${locale}` },
    { name: locale === "en" ? "Offices" : locale === "ru" ? "Офисы" : "Офиси", url: `/${locale}/offices` },
  ];
  const crumbs = breadcrumbs.map((b) => ({ label: b.name, href: b.url }));
  const jsonLd = buildAllJsonLd({
    breadcrumbs,
    specific: { kind: "none" },
  });

  return (
    <div className="min-h-screen bg-corebit-dark text-corebit-light pt-20">
      <StructuredData jsonLd={jsonLd} />

      <SectionWrapper compact>
        <div className="py-6">
          <Breadcrumbs crumbs={crumbs} />
        </div>
      </SectionWrapper>

      <SectionWrapper className="pb-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent mb-6">
            {t.title}
          </h1>
          <p className="text-lg text-[#bdbdbd] leading-relaxed mb-4">
            {t.subtitle}
          </p>
          <p className="text-sm text-[#00C2C2]/85 italic">
            * {t.remoteOfficeNote}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper className="pb-24">
        <div className="space-y-16">
          {countriesSorted.map((country) => {
            const cities = grouped[country].sort((a, b) =>
              a.names[locale].localeCompare(b.names[locale], locale)
            );
            return (
              <div key={country} className="border-t border-white/10 pt-8">
                <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                  {country}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/${locale}/offices/${city.slug}`}
                      className="group flex flex-col justify-between p-4 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-[#00C2C2]/5 hover:border-[#00C2C2]/20 transition-all duration-300"
                    >
                      <span className="font-medium text-gray-200 group-hover:text-white transition-colors">
                        {city.names[locale]}
                      </span>
                      <span className="text-xs text-gray-500 mt-2">
                        {country} →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </div>
  );
}
