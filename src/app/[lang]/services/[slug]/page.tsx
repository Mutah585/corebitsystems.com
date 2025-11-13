// app/[lang]/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  slugifyItem,
  getServiceItemsMap,
  ServiceSlug,
  servicesData,
} from "@/lib/services";
import { getDictionary } from '@/lib/dictionary';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

interface ServiceItem {
  name: string;
  price: string;
  details?: string[];
}

interface PricingCategory {
  category: string;
  items: ServiceItem[];
}

interface ServiceData {
  title: string;
  description: string;
  pricing: PricingCategory[];
}

interface PageProps {
  params: Promise<{ slug: string; lang: string }>;
}

function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale);
}

// Вспомогательные функции для безопасного доступа к переводам
const getServiceTitle = (dict: any, slug: ServiceSlug, fallback: string): string => {
  return dict.services?.serviceTitles?.[slug] || fallback;
};

const getServiceDescription = (dict: any, slug: ServiceSlug, fallback: string): string => {
  return dict.services?.serviceDescriptions?.[slug] || fallback;
};

const getServiceItemName = (dict: any, itemName: string, fallback: string): string => {
  const serviceItems = dict.services?.serviceItems;
  if (!serviceItems || typeof serviceItems !== 'object') return fallback;
  
  // Безопасный доступ через type assertion
  return (serviceItems as Record<string, string>)[itemName] || fallback;
};

const getTranslation = (dict: any, key: string, fallback: string): string => {
  return dict.services?.[key] || fallback;
};

/* ---------- generateStaticParams ---------- */
export async function generateStaticParams() {
  const paths = [];
  
  for (const lang of locales) {
    for (const slug of Object.keys(servicesData)) {
      paths.push({
        lang,
        slug,
      });
    }
  }
  
  return paths;
}

/* ---------- metadata ---------- */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, lang } = await params;
  const typedSlug = slug as ServiceSlug;
  const service = servicesData[typedSlug];
  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(validatedLang);

  if (!service) {
    return { title: "Service Not Found - Corebit Systems" };
  }

  const serviceTitle = getServiceTitle(dict, typedSlug, service.title);
  const serviceDescription = getServiceDescription(dict, typedSlug, service.description);

  return {
    title: `${serviceTitle} - Corebit Systems`,
    description: serviceDescription,
  };
}

/* ---------- page component ---------- */
export default async function ServicePage({ params }: PageProps) {
  const { slug, lang } = await params;
  const typedSlug = slug as ServiceSlug;
  const service = servicesData[typedSlug];
  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(validatedLang);

  if (!service) {
    notFound();
  }

  const itemsMap = getServiceItemsMap(typedSlug);
  if (!itemsMap) {
    notFound();
  }

  // Используем безопасные функции для получения переводов
  const serviceTitle = getServiceTitle(dict, typedSlug, service.title);
  const serviceDescription = getServiceDescription(dict, typedSlug, service.description);
  const pricingTitle = getTranslation(dict, 'pricingTitle', 'Pricing & Packages');
  const learnMoreText = getTranslation(dict, 'learnMore', 'Learn more');

  return (
    <main className="text-[#ededed] min-h-screen pt-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 to-[#1a1a1a]/70 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionWrapper className="max-w-2xl mx-auto text-center" parallax>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            {serviceTitle}
          </h1>
          <p className="mt-4 text-xl text-[#cccccc]">
            {serviceDescription}
          </p>
        </SectionWrapper>

        <SectionWrapper className="mt-4" parallax>
          <h2 className="text-2xl font-semibold text-center text-white mb-8">
            {pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.pricing.map((category) =>
              category.items.map((item) => {
                const itemSlug = slugifyItem(item.name);
                const href = `/${validatedLang}/services/${typedSlug}/${itemSlug}`;

                // Безопасное получение переведенного названия
                const itemName = getServiceItemName(dict, item.name, item.name);

                return (
                  <Link
                    key={item.name}
                    href={href}
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 
                               transition-all duration-300 hover:bg-white/10 hover:border-[#00C2C2]/30 
                               hover:scale-105 group flex flex-col h-full"
                  >
                    <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                      {itemName}
                    </h3>
                    <p className="text-2xl font-bold text-[#00C2C2] mb-4 group-hover:text-white">
                      {item.price}
                    </p>
                    {item.details ? (
                      <ul className="text-sm text-[#999999] space-y-1 flex-grow">
                        {item.details.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex-grow" />
                    )}
                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300 mt-4">
                      {learnMoreText}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </SectionWrapper>
      </div>
    </main>
  );
}