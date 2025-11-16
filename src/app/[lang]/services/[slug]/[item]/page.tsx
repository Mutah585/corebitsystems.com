// app/services/[slug]/[item]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  getServiceItem,
  ServiceSlug,
  ServiceItemKey,
  serviceItemsData,
} from "@/lib/services";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/i18n";

/* ---------- type guards ---------- */
function isServiceSlug(v: string): v is ServiceSlug {
  return [
    "web-development",
    "it-integrations",
    "support-maintenance",
    "mobile-apps",
    "packages",
  ].includes(v);
}

function isServiceItemKey(v: string): v is ServiceItemKey {
  return [
    "landing-1-page",
    "corporate-site-up-to-5-pages",
    "online-store",
    "crm-integration",
    "api-integration",
    "process-automation",
    "site-technical-support",
    "hosting-administration",
    "sla-support-priority",
    "mvp-app",
    "corporate-app",
    "ecommerce-service-app",
    "custom-solution",
    "start",
    "business",
    "enterprise",
    "mobile",
  ].includes(v);
}

function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale);
}

/* ---------- generateStaticParams ---------- */
export async function generateStaticParams() {
  const paths: { slug: string; item: string; lang: string }[] = [];

  for (const lang of locales) {
    Object.entries(serviceItemsData).forEach(([slug, items]) => {
      Object.keys(items).forEach((item) => {
        paths.push({ slug, item, lang });
      });
    });
  }

  return paths;
}

/* ---------- metadata ---------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; item: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, item, lang } = await params;

  if (!isServiceSlug(slug) || !isServiceItemKey(item)) {
    return { title: "Service Not Found - Corebit Systems" };
  }

  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;
  const dict = (await getDictionary(validatedLang)) as Dictionary;

  const data = getServiceItem(slug, item);
  if (!data) {
    return { title: "Service Not Found - Corebit Systems" };
  }

  const itemTitle = dict.services?.serviceItems?.[item] ?? data.title;

  return {
    title: `${itemTitle} - Corebit Systems`,
    description: data.description,
  };
}

/* ---------- page component ---------- */
export default async function ServiceItemPage({
  params,
}: {
  params: Promise<{ slug: string; item: string; lang: string }>;
}) {
  const { slug, item, lang } = await params;

  if (!isServiceSlug(slug) || !isServiceItemKey(item)) {
    notFound();
  }

  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;
  const dict = (await getDictionary(validatedLang)) as Dictionary;

  const data = getServiceItem(slug, item);
  if (!data) {
    notFound();
  }

  // Локализация
  const itemTitle = dict.services?.serviceItems?.[item] ?? data.title;
  const localizedDescription =
    dict.services?.serviceDetails?.[item]?.description ?? data.description;
  const localizedBenefits =
    dict.services?.serviceDetails?.[item]?.benefits ?? data.benefits;
  const localizedDeliverables =
    dict.services?.serviceDetails?.[item]?.deliverables ?? data.deliverables;
  const localizedPrice = dict.services?.servicePrices?.[item] ?? data.price;

  // Метки
  const priceLabel = dict.services?.labels?.price ?? "Price";
  const labelWhy = dict.services?.labels?.whyItMatters ?? "Why it matters";
  const labelWhat = dict.services?.labels?.whatYouGet ?? "What you get";

  return (
    <main className="text-[#ededed] min-h-screen pt-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 to-[#1a1a1a]/70 -z-10" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionWrapper parallax>
          <h1 className="text-3xl font-extrabold text-white mb-4">
            {itemTitle}
          </h1>

          {localizedDescription ? (
            <p className="text-lg text-[#cccccc] mb-6">
              {localizedDescription}
            </p>
          ) : null}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <p className="text-xl font-bold text-[#00C2C2]">
              {priceLabel}: {localizedPrice}
            </p>
          </div>

          {localizedBenefits?.length ? (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white mb-3">
                {labelWhy}
              </h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {localizedBenefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {localizedDeliverables?.length ? (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white mb-3">
                {labelWhat}
              </h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {localizedDeliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </SectionWrapper>
      </div>
    </main>
  );
}