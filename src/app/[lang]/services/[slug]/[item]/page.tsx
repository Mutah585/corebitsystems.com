// src/app/[lang]/services/[slug]/[item]/page.tsx
import type { Metadata } from "next";
import { generateSeo } from "@/seo/generateSeo";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";

import Breadcrumbs from "@/components/Breadcrumbs";

import {
  getServiceItem,
  serviceItemsData,
  type ServiceSlug,
  type ServiceItemKey,
} from "@/lib/services";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { getCanonical } from "@/seo/config";

import { fetchServiceItemFromCms } from "@/lib/strapi/service-items";
import { adaptServiceItemCms } from "@/lib/adapters/adaptServiceItemCms";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isValidServiceSlug(slug: string): slug is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(serviceItemsData, slug);
}

function isValidItemKey(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return Object.prototype.hasOwnProperty.call(serviceItemsData[slug], key);
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

/* --------------------------------------------------------
 * Tiny UI atoms (premium)
 * ------------------------------------------------------ */
function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      className={[
        "h-px w-full",
        "bg-gradient-to-r from-transparent via-white/12 to-transparent",
        className,
      ].join(" ")}
    />
  );
}

function Kicker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "inline-flex items-start gap-2",
        "text-[11px] uppercase tracking-[0.22em]",
        "text-white/55",
        className,
      ].join(" ")}
    >
      <span
        className="
          mt-[0.55em]
          h-[6px] w-[6px]
          rounded-full
          bg-[#00C2C2]/80
          shadow-[0_0_18px_rgba(0,194,194,0.25)]
          shrink-0
        "
      />
      <span>{children}</span>
    </div>
  );
}

function SectionHalo({
  className = "",
  strength = 0.14,
}: {
  className?: string;
  strength?: number;
}) {
  return (
    <div
      className={[
        "pointer-events-none absolute inset-x-0 -top-12",
        "h-[260px] md:h-[320px]",
        "blur-[90px] opacity-70",
        className,
      ].join(" ")}
      style={{
        background: `radial-gradient(ellipse at center, rgba(0,194,194,${strength}), transparent 65%)`,
      }}
    />
  );
}

function SoftPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "relative rounded-3xl border border-white/10",
        "bg-white/[0.035] backdrop-blur-md",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        className,
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent opacity-70" />
      {children}
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">
        {label}
      </div>
      <div className="mt-1 text-[13px] text-white/80">{value}</div>
    </div>
  );
}

function BulletList({
  items,
  tone = "cyan",
}: {
  items: string[];
  tone?: "cyan" | "muted";
}) {
  const dot =
    tone === "cyan"
      ? "bg-[#00C2C2]/85 shadow-[0_0_16px_rgba(0,194,194,0.22)]"
      : "bg-white/35";

  return (
    <ul className="mt-3 space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            className={[
              "block self-start flex-shrink-0",
              "mt-[0.55em] h-2 w-2 rounded-full",
              dot,
            ].join(" ")}
          />
          <span className="text-white/78 leading-relaxed">{t}</span>
        </li>
      ))}
    </ul>
  );
}

type FaqLike = { question: string; answer: string };

function FaqBlock({ items, label }: { items: FaqLike[]; label: string }) {
  return (
    <SoftPanel className="p-6 md:p-8">
      <div className="space-y-6">
        {items.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
              {label} {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-2 font-medium text-white tracking-[-0.01em]">
              {f.question}
            </h3>
            <p className="mt-3 text-white/70 leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </div>
    </SoftPanel>
  );
}
/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string; item: string }>;
}): Promise<Metadata> {
  const { lang, slug, item } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug as ServiceSlug, item)) {
    return {
      title: `${dict.notFound.title} | Corebit Systems`,
      description: dict.notFound.descriptionMeta,
    };
  }

  const serviceSlug = slug as ServiceSlug;
  const itemKey = item as ServiceItemKey;

  const staticData = getServiceItem(serviceSlug, itemKey);
  if (!staticData) {
    return {
      title: `${dict.notFound.title} | Corebit Systems`,
      description: dict.notFound.descriptionMeta,
    };
  }

  const cmsItem = await fetchServiceItemFromCms(serviceSlug, itemKey, locale);
  const cmsData = cmsItem ? adaptServiceItemCms(cmsItem) : null;

  const section = dict.services;
  const seoItem = dict.servicesItemsSeo?.[serviceSlug]?.[itemKey];

  const title =
    cmsData?.h1 ??
    seoItem?.h1 ??
    section.serviceItems[itemKey] ??
    staticData.title;

  const description =
    cmsData?.intro ??
    seoItem?.intro ??
    section.serviceDetails?.[itemKey]?.description ??
    staticData.description ??
    title;

  return generateSeo({
    lang: locale,
    path: `/${locale}/services/${serviceSlug}/${itemKey}`,
    title,
    description,
    ogAccent: "serviceDetail",
  });
}
/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ServiceItemPage({
  params,
}: {
  params: Promise<{ slug: string; item: string; lang: string }>;
}) {
  const { slug, item, lang } = await params;

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug as ServiceSlug, item)) {
    notFound();
  }

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const section = dict.services;
  const seoItems = dict.servicesItemsSeo;
  const ui = dict.servicesItemsUi;

  const serviceSlug = slug as ServiceSlug;
  const itemKey = item as ServiceItemKey;

  const staticData = getServiceItem(serviceSlug, itemKey);
  if (!staticData) notFound();

  const cmsItem = await fetchServiceItemFromCms(serviceSlug, itemKey, locale);

  const cmsData = cmsItem ? adaptServiceItemCms(cmsItem) : null;

  const seoItem = seoItems?.[serviceSlug]?.[itemKey];

  const title =
    cmsData?.h1 ??
    seoItem?.h1 ??
    section.serviceItems[itemKey] ??
    staticData.title;

  const intro =
    cmsData?.intro ??
    seoItem?.intro ??
    section.serviceDetails?.[itemKey]?.description ??
    staticData.description ??
    "";

  const problems = cmsData?.problems ?? seoItem?.problems ?? [];
  const process = cmsData?.process ?? seoItem?.process ?? [];
  const useCases = cmsData?.useCases ?? seoItem?.useCases ?? [];

  const outcomes =
    cmsData?.outcomes ??
    seoItem?.outcomes ??
    section.serviceDetails?.[itemKey]?.benefits ??
    staticData.benefits ??
    [];

  const deliverables =
    section.serviceDetails?.[itemKey]?.deliverables ??
    staticData.deliverables ??
    [];

  const whyChoose = cmsData?.whyChoose ?? seoItem?.whyChoose ?? [];

  const notIncluded = String(itemKey).includes("support")
    ? (ui?.details.notIncluded.variants?.support ??
      ui?.details.notIncluded.defaultItems ??
      [])
    : String(itemKey).includes("hosting")
      ? (ui?.details.notIncluded.variants?.hosting ??
        ui?.details.notIncluded.defaultItems ??
        [])
      : (ui?.details.notIncluded.defaultItems ?? []);

  const delivery = {
    timeline:
      String(itemKey).includes("support") || String(itemKey).includes("sla")
        ? ui?.delivery.values.timelineSupportOrSla
        : ui?.delivery.values.timelineDefault,
    involvement: String(itemKey).includes("sla")
      ? ui?.delivery.values.involvementSla
      : ui?.delivery.values.involvementDefault,
    outcome: ui?.delivery.values.outcomeDefault,
  };

  const price = staticData.price;

  const relativePath = `/${locale}/services/${serviceSlug}/${itemKey}`;
  const canonicalUrl = getCanonical(relativePath);

  const breadcrumbTitle =
    section.serviceItems[itemKey] ?? // короткое имя из словаря
    staticData.title; // fallback

  const options = {
    serviceItemTitle: breadcrumbTitle,
  };

  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict, options);

  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? relativePath,
  }));

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? relativePath,
  }));

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs,
    specific: {
      kind: "service",
      data: {
        name: title,
        description: intro || title,
        url: canonicalUrl,
      },
    },
  });

  const commitments = String(itemKey).includes("sla")
    ? (ui?.commitments.variants?.sla ?? ui?.commitments.defaultItems)
    : String(itemKey).includes("hosting")
      ? (ui?.commitments.variants?.hosting ?? ui?.commitments.defaultItems)
      : ui?.commitments.defaultItems;

  const accentStrength = clamp(
    0.14 + (String(itemKey).length % 4) * 0.02,
    0.14,
    0.2,
  );

  const faq = cmsData?.faq ?? seoItem?.faq ?? [];
  return (
    <main className="min-h-screen relative pt-14 md:pt-16 pb-28 md:pb-32">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BREADCRUMBS */}
        <div className="pt-5 md:pt-6 mb-8 md:mb-10" data-reveal>
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* ------------------------------------------------------
         * HERO
         * ---------------------------------------------------- */}
        <header className="relative" data-reveal>
          <SectionHalo strength={accentStrength} className="top-[-72px]" />

          <div className="max-w-5xl mx-auto text-center relative">
            <div className="flex justify-center">
              <Kicker>
                {dict.services.serviceTitles?.[serviceSlug] ??
                  ui?.hero.kickerFallbackService}
                <span className="text-white/35">•</span>
                {section.serviceItems[itemKey] ?? staticData.title}
              </Kicker>
            </div>

            <h1
              className="
                mt-5
                font-normal
                tracking-[-0.03em]
                text-[clamp(1.95rem,5.2vw,3rem)]
                leading-[1.15]
                md:leading-[1.08]
                text-white/90
                max-w-4xl mx-auto
              "
            >
              {title}
            </h1>

            {intro ? (
              <p className="mt-5 text-[14px] md:text-[16px] text-white/65 max-w-3xl mx-auto">
                {intro}
              </p>
            ) : null}

            {price && (
              <div className="mt-8 flex items-baseline justify-center gap-2 text-white/55">
                <span className="text-[12px] uppercase tracking-[0.22em] text-white/45">
                  {section.labels.price}
                </span>

                <span className="h-1 w-1 rounded-full bg-white/25 relative top-[-0.1em]" />

                <span className="text-[16px] md:text-[18px] text-[#00C2C2] font-medium leading-none">
                  {dict.pricingUi.from} €{price.amount.toLocaleString()}
                  {price.period === "month" && ` ${dict.pricingUi.perMonth}`}
                </span>
              </div>
            )}

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={`/${locale}/contact`}
                className="
                  group relative inline-flex items-center justify-center
                  h-11 px-6 rounded-full
                  bg-[#00C2C2] text-black font-medium
                  transition hover:bg-[#00e0e0]
                "
              >
                {ui?.hero.ctaPrimary}
              </Link>

              <a
                href="#details"
                className="
                  inline-flex items-center justify-center
                  h-11 px-6 rounded-full
                  border border-white/14 bg-white/[0.03] text-white/80
                "
              >
                {ui?.hero.ctaSecondary}
              </a>
            </div>

            <p className="mt-6 text-[12px] text-white/50">
              {ui?.hero.microNote}
            </p>
          </div>

          <div className="mt-10 md:mt-12">
            <Divider />
          </div>
        </header>

        {/* ------------------------------------------------------
         * EXEC SUMMARY
         * ---------------------------------------------------- */}
        <section className="relative mt-12 md:mt-14 mb-16 md:mb-20">
          <SectionHalo strength={0.11} className="top-[-48px]" />

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 lg:gap-10">
            <SoftPanel className="p-6 md:p-8">
              <Kicker>{ui?.execSummary.kicker}</Kicker>

              <h2 className="mt-4 text-[20px] md:text-[22px] text-white">
                {ui?.execSummary.title}
              </h2>

              <p className="mt-4 text-white/70 max-w-2xl">
                {ui?.execSummary.body}
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                {ui?.execSummary.stats.map((s, i) => (
                  <StatPill key={i} label={s.label} value={s.value} />
                ))}
              </div>
            </SoftPanel>

            <SoftPanel className="p-6 md:p-7">
              <Kicker>{ui?.commitments.kicker}</Kicker>
              <p className="mt-4 text-white/70">{ui?.commitments.intro}</p>

              <div className="mt-5">
                <BulletList items={commitments ?? []} tone="cyan" />
              </div>

              <div className="mt-5 text-[12px] text-white/50">
                {ui?.commitments.note}
              </div>
            </SoftPanel>
          </div>

          <div className="mt-12">
            <Divider />
          </div>
        </section>

        {/* ------------------------------------------------------
         * PROBLEMS / PROCESS / USE CASES
         * ---------------------------------------------------- */}
        {(problems.length > 0 || process.length > 0 || useCases.length > 0) && (
          <section className="relative mb-16 md:mb-20">
            <SectionHalo strength={0.12} className="top-[-44px]" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {problems.length > 0 && (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>{ui?.sections.problems.kicker}</Kicker>
                  <h3 className="mt-4 text-white">
                    {ui?.sections.problems.title}
                  </h3>
                  <p className="mt-3 text-white/55">
                    {ui?.sections.problems.description}
                  </p>
                  <BulletList items={problems} tone="muted" />
                </SoftPanel>
              )}

              {process.length > 0 && (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>{ui?.sections.process.kicker}</Kicker>
                  <h3 className="mt-4 text-white">
                    {ui?.sections.process.title}
                  </h3>
                  <p className="mt-3 text-white/55">
                    {ui?.sections.process.description}
                  </p>

                  <ol className="mt-5 space-y-4">
                    {process.map((s, i) => (
                      <li
                        key={i}
                        className="p-4 rounded-2xl border border-white/10"
                      >
                        <div className="text-[11px] uppercase text-white/45">
                          {ui?.sections.process.stepLabel}{" "}
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-2 text-white/78">{s}</div>
                      </li>
                    ))}
                  </ol>
                </SoftPanel>
              )}

              {useCases.length > 0 && (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>{ui?.sections.useCases.kicker}</Kicker>
                  <h3 className="mt-4 text-white">
                    {ui?.sections.useCases.title}
                  </h3>
                  <p className="mt-3 text-white/55">
                    {ui?.sections.useCases.description}
                  </p>

                  <div className="mt-5 space-y-4">
                    {useCases.map((uc, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl border border-white/10"
                      >
                        <div className="text-[11px] uppercase text-white/45">
                          {ui?.sections.useCases.itemLabel}{" "}
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-2 text-white font-medium">
                          {uc.title}
                        </div>
                        <div className="mt-2 text-white/70">
                          {uc.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </SoftPanel>
              )}
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        )}
        {/* ------------------------------------------------------
         * DETAILS
         * ---------------------------------------------------- */}
        <section id="details" className="relative mb-16 md:mb-20">
          <SectionHalo strength={0.12} className="top-[-44px]" />

          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <Kicker>{ui?.details.kicker}</Kicker>
              <h2 className="mt-3 text-2xl md:text-[28px] text-white">
                {ui?.details.title}
              </h2>
              <p className="mt-3 text-white/65 max-w-2xl mx-auto">
                {ui?.details.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              {outcomes.length > 0 && (
                <SoftPanel className="p-6 md:p-8">
                  <Kicker>{section.labels.whyItMatters}</Kicker>
                  <p className="mt-3 text-white/55">
                    {ui?.details.outcomesDescription}
                  </p>

                  <BulletList items={outcomes} tone="cyan" />

                  {whyChoose.length > 0 && (
                    <>
                      <Divider className="opacity-80 mt-8" />
                      <div className="mt-6">
                        <div className="text-[11px] uppercase text-white/45">
                          {ui?.details.principlesLabel}
                        </div>
                        <div className="mt-3 space-y-3">
                          {whyChoose.map((w, i) => (
                            <div
                              key={i}
                              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                            >
                              <div className="text-white/78">{w}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </SoftPanel>
              )}

              <SoftPanel className="p-6 md:p-8">
                <Kicker>{section.labels.whatYouGet}</Kicker>

                {deliverables.length > 0 ? (
                  <BulletList items={deliverables} tone="muted" />
                ) : (
                  <p className="text-white/55">
                    {ui?.details.deliverablesFallback}
                  </p>
                )}

                {/* Scope hint */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
                  <div className="text-[11px] uppercase text-white/45">
                    {ui?.details.scopeHint.title}
                  </div>
                  <p className="mt-1 text-[13px] text-white/65">
                    {ui?.details.scopeHint.body}
                  </p>
                </div>

                <Divider className="opacity-80 mt-8" />

                <div className="mt-6">
                  <div className="text-[11px] uppercase text-white/45">
                    {ui?.details.notIncluded.label}
                  </div>
                  <p className="mt-3 text-white/55">
                    {ui?.details.notIncluded.description}
                  </p>
                  <BulletList items={notIncluded} tone="muted" />
                </div>
              </SoftPanel>
            </div>
          </div>

          <Divider className="opacity-80 mt-12" />
        </section>

        {/* ------------------------------------------------------
         * DELIVERY EXPECTATIONS
         * ---------------------------------------------------- */}
        <section className="relative mb-16 md:mb-20">
          <SectionHalo strength={0.11} className="top-[-44px]" />

          <div className="max-w-6xl mx-auto">
            <SoftPanel className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:justify-between gap-6">
                <div>
                  <Kicker>{ui?.delivery.kicker}</Kicker>
                  <h2 className="mt-3 text-2xl md:text-[26px] text-white">
                    {ui?.delivery.title}
                  </h2>
                  <p className="mt-3 text-white/65 max-w-2xl">
                    {ui?.delivery.description}
                  </p>
                </div>

                {price && (
                  <div className="md:text-right">
                    <div className="text-[11px] uppercase text-white/45 leading-none">
                      {ui?.delivery.priceLabel}
                    </div>

                    <div
                      className="
                        mt-2
                        flex items-baseline justify-end gap-2
                        tracking-[-0.02em]
                      "
                    >
                      <span className="text-[20px] leading-none font-semibold text-[#00C2C2]/90">
                        €{price.amount.toLocaleString()}
                      </span>

                      {price.period === "month" && (
                        <span className="text-[12px] leading-none text-white/45">
                          {dict.pricingUi.perMonth}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Divider className="opacity-80 mt-8" />

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase text-white/45">
                    {ui?.delivery.cards.timelineLabel}
                  </div>
                  <div className="mt-2 text-white/78">{delivery.timeline}</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase text-white/45">
                    {ui?.delivery.cards.involvementLabel}
                  </div>
                  <div className="mt-2 text-white/78">
                    {delivery.involvement}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase text-white/45">
                    {ui?.delivery.cards.outcomeLabel}
                  </div>
                  <div className="mt-2 text-white/78">{delivery.outcome}</div>
                </div>
              </div>
            </SoftPanel>
          </div>
        </section>

        {/* ------------------------------------------------------
         * FAQ
         * ---------------------------------------------------- */}
        {faq.length > 0 && (
          <section className="mt-2 mb-16 md:mb-20">
            <div className="max-w-4xl mx-auto text-center">
              <Kicker>{ui?.faq.kicker}</Kicker>
              <h2 className="mt-3 text-2xl md:text-[28px] text-white">
                {ui?.faq.title}
              </h2>
              <p className="mt-3 text-white/65">{ui?.faq.description}</p>

              <div className="mt-10">
                <FaqBlock items={faq} label={ui?.faq.itemLabel ?? "FAQ"} />
              </div>
            </div>
          </section>
        )}

        {/* ------------------------------------------------------
         * FINAL CTA
         * ---------------------------------------------------- */}
        <section className="text-center mt-2">
          <div className="max-w-4xl mx-auto">
            <SoftPanel className="p-7 md:p-10">
              <Kicker>{ui?.finalCta.kicker}</Kicker>

              <p className="mt-5 text-[18px] md:text-[20px] text-white/85 max-w-3xl mx-auto">
                {ui?.finalCta.body}
              </p>

              <p className="mt-3 text-[13px] text-white/55">
                {ui?.finalCta.microNote}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href={`/${locale}/contact`}
                  className="
                    group relative inline-flex items-center justify-center
                    h-11 px-6 rounded-full
                    bg-[#00C2C2] text-black font-medium
                    transition hover:bg-[#00e0e0]
                  "
                >
                  {ui?.finalCta.primary}
                </Link>

                <a
                  href={`/${locale}/services/${serviceSlug}`}
                  className="
                    inline-flex items-center justify-center
                    h-11 px-6 rounded-full
                    border border-white/14 bg-white/[0.03] text-white/80
                  "
                >
                  {ui?.finalCta.secondary}
                </a>
              </div>
            </SoftPanel>
          </div>
        </section>

        <div className="mt-16">
          <Divider className="opacity-60" />
        </div>
      </div>
    </main>
  );
}
