// src/app/[lang]/offices/[city]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import { locations } from "@/data/locations";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

interface PageProps {
  params: Promise<{ lang: string; city: string }>;
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

const servicesList = {
  en: [
    { slug: "web-development", title: "Web Development", desc: "High-performance websites and Next.js applications." },
    { slug: "system-architecture", title: "System Architecture", desc: "Scalable backend systems and cloud-native solutions." },
    { slug: "dedicated-teams", title: "Dedicated Teams", desc: "Elite engineering-first software developers for your company." },
    { slug: "performance-optimization", title: "Performance Optimization", desc: "Speed auditing, core web vitals, and backend scalability." },
  ],
  ru: [
    { slug: "web-development", title: "Веб-разработка", desc: "Высокопроизводительные веб-сайты и приложения на Next.js." },
    { slug: "system-architecture", title: "Архитектура систем", desc: "Масштабируемые серверные системы и облачные решения." },
    { slug: "dedicated-teams", title: "Выделенные команды", desc: "Выделенные команды разработчиков топ-уровня для вашего проекта." },
    { slug: "performance-optimization", title: "Оптимизация производительности", desc: "Аудит скорости, Core Web Vitals и оптимизация бэкенда." },
  ],
  bg: [
    { slug: "web-development", title: "Веб разработка", desc: "Високопроизводителни уебсайтове и Next.js приложения." },
    { slug: "system-architecture", title: "Архитектура на системи", desc: "Мащабируеми бекенд системи и облачни решения." },
    { slug: "dedicated-teams", title: "Специализирани екипи", desc: "Елитни софтуерни разработчици за вашия бизнес." },
    { slug: "performance-optimization", title: "Оптимизация на производителността", desc: "Одит на скоростта, Core Web Vitals и оптимизация на бекенда." },
  ],
};

const tCity = {
  en: {
    heroKicker: "Software Engineering & Consulting",
    remoteNote: "We operate remotely across the entire territory of {city}, providing high-performance software development and consulting services. Project coordination is managed from our central office in Burgas, Bulgaria.",
    servicesTitle: "Our Localized Services",
    servicesSubtitle: "Select a specialized service to explore tailored architectures and pricing packages in {city}.",
  },
  ru: {
    heroKicker: "Разработка ПО и ИТ-консалтинг",
    remoteNote: "Мы работаем удаленно по всей территории {city}, предоставляя услуги консалтинга и высоконагруженной разработки. Координация проектов ведется из нашего центрального офиса в Бургасе (Болгария).",
    servicesTitle: "Наши локализованные услуги",
    servicesSubtitle: "Выберите интересующее направление, чтобы узнать подробности и цены в городе {city}.",
  },
  bg: {
    heroKicker: "Софтуерно инженерство и ИТ консултации",
    remoteNote: "Работим дистанционно на цялата територия на {city}, като предлагаме софтуерна разработка и ИТ консултации с висока производителност. Координацията на проектите се управлява от централния ни офис в Бургас, България.",
    servicesTitle: "Нашите локализирани услуги",
    servicesSubtitle: "Изберете специализирана услуга, за да научите подробности и цени за град {city}.",
  },
};

export async function generateStaticParams() {
  const params: Array<{ lang: string; city: string }> = [];
  for (const lang of locales) {
    for (const loc of locations) {
      params.push({ lang, city: loc.slug });
    }
  }
  return params;
}

export async function generateMetadata(props: PageProps) {
  const { lang, city } = await props.params;
  const locale = resolveLocale(lang);
  const location = locations.find((l) => l.slug === city);

  if (!location) return {};

  const cityName = location.names[locale];
  const countryName = location.country[locale];
  const t = tCity[locale];

  const title = locale === "en"
    ? `Software Engineering & IT Consulting in ${cityName} | Corebit Systems`
    : locale === "ru"
    ? `Разработка ПО и ИТ-консалтинг в ${cityName} | Corebit Systems`
    : `Софтуерно инженерство и ИТ услуги в ${cityName} | Corebit Systems`;

  const description = t.remoteNote.replace("{city}", `${cityName} (${countryName})`);

  return generateSeo({
    title,
    description,
    path: `/${locale}/offices/${city}`,
    lang: locale,
  });
}

export default async function OfficeCityPage(props: PageProps) {
  const { lang, city } = await props.params;
  const locale = resolveLocale(lang);
  const location = locations.find((l) => l.slug === city);

  if (!location) {
    return notFound();
  }

  const cityName = location.names[locale];
  const t = tCity[locale];
  const dict = await getDictionary(locale);

  const breadcrumbs = [
    { name: locale === "en" ? "Home" : locale === "ru" ? "Главная" : "Начало", url: `/${locale}` },
    { name: locale === "en" ? "Offices" : locale === "ru" ? "Офисы" : "Офиси", url: `/${locale}/offices` },
    { name: cityName, url: `/${locale}/offices/${city}` },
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

      {/* HERO SECTION */}
      <SectionWrapper className="pb-12">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00C2C2]/20 bg-[#00C2C2]/5 text-xs text-[#00C2C2] tracking-wider uppercase mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00C2C2]" />
            {t.heroKicker}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent mb-8">
            Corebit Systems <span className="text-[#00C2C2]">{cityName}</span>
          </h1>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-sm max-w-3xl">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              {t.remoteNote.replace("{city}", cityName)}
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* SERVICES SECTION */}
      <SectionWrapper className="py-16 border-t border-white/5">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {t.servicesTitle}
          </h2>
          <p className="text-gray-400 max-w-2xl">
            {t.servicesSubtitle.replace("{city}", cityName)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesList[locale].map((service) => (
            <Link
              key={service.slug}
              href={`/${locale}/offices/${city}/${service.slug}`}
              className="group flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-[#00C2C2]/[0.02] hover:border-[#00C2C2]/25 transition-all duration-300 shadow-lg"
            >
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#00C2C2] transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <div className="text-[#00C2C2] text-sm font-medium mt-6 flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                <span>{locale === "en" ? "Explore Service" : locale === "ru" ? "Подробнее" : "Разгледай"}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* CONTACT FORM SECTION */}
      <SectionWrapper className="py-16 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <Contact t={dict.contact} lang={locale} />
        </div>
      </SectionWrapper>
    </div>
  );
}
