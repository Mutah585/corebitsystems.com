// src/app/[lang]/offices/[city]/[service]/page.tsx
import { notFound } from "next/navigation";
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
  params: Promise<{ lang: string; city: string; service: string }>;
}

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

const serviceDetails = {
  en: {
    "web-development": {
      title: "Web Development Services",
      kicker: "Next.js & React Apps",
      desc: "We build fast, secure, and SEO-optimized web applications customized to your business goals. Our engineering team focuses on clean code, responsive layouts, and outstanding user experience.",
      features: [
        "React & Next.js (App Router)",
        "TypeScript & Clean Code",
        "Responsive Modern Layouts",
        "Lighthouse 100/100 Optimizations",
      ],
    },
    "system-architecture": {
      title: "System Architecture Services",
      kicker: "High-Load & Cloud Design",
      desc: "We design robust system architectures for heavy traffic loads, utilizing cloud-native patterns and database optimization. We ensure your backend scales seamlessly with your business expansion.",
      features: [
        "Microservices & Serverless",
        "High-Traffic Database Tuning",
        "Cloud-Native Infrastructure (AWS/Vercel)",
        "API Gateway & Load Balancing",
      ],
    },
    "dedicated-teams": {
      title: "Dedicated Software Development Teams",
      kicker: "Elite Team Extension",
      desc: "Inject senior software engineers, system architects, and DevOps specialists into your product development cycle. Our team extension model ensures immediate collaboration and high code standards.",
      features: [
        "Senior-level Developers Only",
        "Agile-first Methodology",
        "Seamless Integration with Your Teams",
        "Transparent Reporting & Deliverables",
      ],
    },
    "performance-optimization": {
      title: "Performance Optimization Services",
      kicker: "Speed & Web Vitals Audit",
      desc: "Slow websites kill conversion rates. We audit, refactor, and speed up existing React/Next.js codebases, ensuring perfect Core Web Vitals scores and optimal user engagement.",
      features: [
        "Core Web Vitals Boost",
        "JS Bundle Size Reduction",
        "Dynamic Caching & Edge Middleware",
        "DB Query Optimization",
      ],
    },
  },
  ru: {
    "web-development": {
      title: "Услуги веб-разработки",
      kicker: "Приложения на React и Next.js",
      desc: "Создаем быстрые, защищенные и оптимизированные для поисковых систем веб-приложения под ваши бизнес-задачи. Особое внимание уделяем чистому коду, отзывчивому интерфейсу и безупречному UX.",
      features: [
        "React и Next.js (App Router)",
        "Разработка на TypeScript",
        "Современный адаптивный дизайн",
        "Оптимизация под Lighthouse 100/100",
      ],
    },
    "system-architecture": {
      title: "Разработка архитектуры систем",
      kicker: "Проектирование высоконагруженных систем",
      desc: "Проектируем надежную архитектуру для высоких нагрузок с использованием современных облачных паттернов и оптимизации баз данных. Гарантируем масштабируемость бэкенда при росте вашего бизнеса.",
      features: [
        "Микросервисы и Serverless",
        "Оптимизация запросов и баз данных",
        "Облачная инфраструктура (AWS/Vercel/Cloudflare)",
        "Балансировка нагрузок и API Gateways",
      ],
    },
    "dedicated-teams": {
      title: "Выделенные команды разработчиков",
      kicker: "Интеграция опытных разработчиков",
      desc: "Подключаем старших разработчиков, системных архитекторов и DevOps-специалистов к вашему процессу разработки. Наша модель расширения команд обеспечивает быструю синергию и высокие стандарты кода.",
      features: [
        "Только Senior-разработчики",
        "Agile-ориентированная разработка",
        "Бесшовная интеграция в ваши процессы",
        "Прозрачная отчетность и прогнозируемый результат",
      ],
    },
    "performance-optimization": {
      title: "Услуги оптимизации производительности",
      kicker: "Аудит скорости и Web Vitals",
      desc: "Медленный сайт снижает конверсию. Мы проведем аудит, рефакторинг и оптимизацию вашего кода на React/Next.js для достижения идеальных показателей Core Web Vitals и роста конверсии.",
      features: [
        "Оптимизация Core Web Vitals",
        "Сокращение размера JS-бандлов",
        "Настройка кэширования на Edge серверах",
        "Оптимизация бэкенда и баз данных",
      ],
    },
  },
  bg: {
    "web-development": {
      title: "Услуги за веб разработка",
      kicker: "Next.js & React приложения",
      desc: "Изграждаме бързи, сигурни и SEO-оптимизирани уеб приложения, персонализирани за вашите бизнес цели. Нашият инженерен екип се фокусира върху чистия код, адаптивния дизайн и отличното потребителско изживяване.",
      features: [
        "React & Next.js (App Router)",
        "Разработка с TypeScript",
        "Модерен адаптивен дизайн",
        "Оптимизация под Lighthouse 100/100",
      ],
    },
    "system-architecture": {
      title: "Проектиране и архитектура на системи",
      kicker: "Проектиране за високо натоварване",
      desc: "Проектираме стабилни системни архитектури за интензивен трафик, използвайки съвременни облачни модели и оптимизация на бази данни. Гарантируем безпроблемно мащабиране на вашия бекенд.",
      features: [
        "Микроуслуги и Serverless архитектура",
        "Оптимизация на бази данни",
        "Облачна инфраструктура (AWS/Vercel/Cloudflare)",
        "Балансиране на натоварването и API Gateways",
      ],
    },
    "dedicated-teams": {
      title: "Специализирани екипи за разработка",
      kicker: "Разширяване на ИТ екипа",
      desc: "Включете опитни софтуерни инженери, системни архитекти и DevOps специалисти във вашия цикъл на разработка. Нашият модел гарантира бърза синергия и високи софтуерни стандарти.",
      features: [
        "Само Senior софтуерни разработчици",
        "Agile-ориентирана методология",
        "Безпроблемна интеграция с вашите екипи",
        "Прозрачна отчетност и предвидими резултати",
      ],
    },
    "performance-optimization": {
      title: "Услуги за оптимизация на производителността",
      kicker: "Одит на скоростта и Web Vitals",
      desc: "Бавните уебсайтове намаляват конверсиите. Ние правим одит, рефакторинг и ускорение на съществуващ React/Next.js код, гарантирайки максимални резултати на Core Web Vitals.",
      features: [
        "Подобряване на Core Web Vitals",
        "Намаляване на размера на JS файловете",
        "Динамично кеширане на Edge ниво",
        "Оптимизация на заявките към бази данни",
      ],
    },
  },
};

const tCityService = {
  en: {
    remoteNote: "We operate remotely across the entire territory of {city}, providing high-performance software development and consulting services. Project coordination is managed from our central office in Burgas, Bulgaria.",
    benefitsTitle: "Key Benefits for Your Project",
  },
  ru: {
    remoteNote: "Мы работаем удаленно по всей территории {city}, предоставляя услуги консалтинга и высоконагруженной разработки. Координация проектов ведется из нашего центрального офиса в Бургасе (Болгария).",
    benefitsTitle: "Ключевые преимущества для вашего проекта",
  },
  bg: {
    remoteNote: "Работим дистанционно на цялата територия на {city}, като предлагаме софтуерна разработка и ИТ консултации с висока производителност. Координацията на проектите се управлява от централния ни офис в Бургас, България.",
    benefitsTitle: "Ключови предимства за вашия проект",
  },
};

export async function generateStaticParams() {
  const params: Array<{ lang: string; city: string; service: string }> = [];
  const services = ["web-development", "system-architecture", "dedicated-teams", "performance-optimization"];
  for (const lang of locales) {
    for (const loc of locations) {
      for (const service of services) {
        params.push({ lang, city: loc.slug, service });
      }
    }
  }
  return params;
}

export async function generateMetadata(props: PageProps) {
  const { lang, city, service } = await props.params;
  const locale = resolveLocale(lang);
  const location = locations.find((l) => l.slug === city);
  const serviceKey = service as keyof typeof serviceDetails.en;
  const sData = serviceDetails[locale]?.[serviceKey];

  if (!location || !sData) return {};

  const cityName = location.names[locale];
  const countryName = location.country[locale];
  const t = tCityService[locale];

  const title = `${sData.title} in ${cityName} | Corebit Systems`;
  const description = `${sData.desc} ${t.remoteNote.replace("{city}", `${cityName} (${countryName})`)}`;

  return generateSeo({
    title,
    description,
    path: `/${locale}/offices/${city}/${service}`,
    lang: locale,
  });
}

export default async function OfficeCityServicePage(props: PageProps) {
  const { lang, city, service } = await props.params;
  const locale = resolveLocale(lang);
  const location = locations.find((l) => l.slug === city);
  const serviceKey = service as keyof typeof serviceDetails.en;
  const sData = serviceDetails[locale]?.[serviceKey];

  if (!location || !sData) {
    return notFound();
  }

  const cityName = location.names[locale];
  const t = tCityService[locale];
  const dict = await getDictionary(locale);

  const breadcrumbs = [
    { name: locale === "en" ? "Home" : locale === "ru" ? "Главная" : "Начало", url: `/${locale}` },
    { name: locale === "en" ? "Offices" : locale === "ru" ? "Офисы" : "Офиси", url: `/${locale}/offices` },
    { name: cityName, url: `/${locale}/offices/${city}` },
    { name: sData.title, url: `/${locale}/offices/${city}/${service}` },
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
            {sData.kicker}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent mb-8">
            {sData.title} <span className="text-[#00C2C2]">in {cityName}</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mb-8">
            {sData.desc}
          </p>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-sm max-w-3xl">
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              {t.remoteNote.replace("{city}", cityName)}
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* BENEFITS / FEATURES */}
      <SectionWrapper className="py-16 border-t border-white/5">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {t.benefitsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
          {sData.features.map((feature, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.01] border border-white/5"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00C2C2]/15 text-[#00C2C2] flex items-center justify-center font-bold text-xs">
                ✓
              </span>
              <p className="text-gray-300 font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CONTACT FORM */}
      <SectionWrapper className="py-16 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <Contact t={dict.contact} lang={locale} />
        </div>
      </SectionWrapper>
    </div>
  );
}
