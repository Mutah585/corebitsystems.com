// src/app/[lang]/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";

import SectionWrapper from "@/components/layout/SectionWrapper";
import Breadcrumbs from "@/components/Breadcrumbs";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import {
  servicesData,
  getServiceItemsMap,
  getServiceItem,
  type ServiceSlug,
  type ServiceItemKey,
} from "@/lib/services";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { getCanonical } from "@/seo/config";

import { fetchServiceSeoBySlug } from "@/lib/strapi/service-seo";
import { resolveServiceSeo } from "@/lib/adapters/serviceSeo";

/* -------------------------------------------------------- */
/* Helpers */
/* -------------------------------------------------------- */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isServiceSlug(v: string): v is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(servicesData, v);
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

/* ---- pricing category title guard (NO any) ---- */
type PricingCategoryWithTitle = { title: string };

function hasCategoryTitle(
  category: unknown,
): category is PricingCategoryWithTitle {
  return (
    typeof category === "object" &&
    category !== null &&
    "title" in category &&
    typeof (category as { title?: unknown }).title === "string"
  );
}

/* -------------------------------------------------------- */
/* Tiny UI atoms */
/* -------------------------------------------------------- */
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
        "inline-flex items-center gap-2",
        "text-[11px] uppercase tracking-[0.22em]",
        "text-white/55",
        className,
      ].join(" ")}
    >
      <span className="h-[6px] w-[6px] rounded-full bg-[#00C2C2]/80 shadow-[0_0_18px_rgba(0,194,194,0.25)]" />
      <span>{children}</span>
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      {kicker ? (
        <div className={isCenter ? "flex justify-center" : ""}>
          <Kicker>{kicker}</Kicker>
        </div>
      ) : null}

      <h2 className="mt-3 text-2xl md:text-[28px] font-semibold text-white tracking-[-0.02em]">
        {title}
      </h2>

      {subtitle ? (
        <p
          className={[
            "mt-3 text-sm md:text-[15px]",
            "text-white/65 leading-relaxed",
            isCenter ? "max-w-2xl mx-auto" : "max-w-2xl",
          ].join(" ")}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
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

/* -------------------------------------------------------- */
/* SEO */
/* -------------------------------------------------------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  if (!isServiceSlug(slug)) {
    return {
      title: `${dict.notFound.title} | Corebit Systems`,
      description: dict.notFound.descriptionMeta,
    };
  }

  const cmsSeo = await fetchServiceSeoBySlug(slug, locale);

  const title =
    cmsSeo?.h1 ||
    dict.servicesSeo?.[slug]?.h1 ||
    dict.services.serviceTitles[slug];

  const description =
    cmsSeo?.intro ||
    dict.servicesSeo?.[slug]?.intro ||
    dict.services.serviceDescriptions[slug];

  return generateSeo({
    lang: locale,
    path: `/${locale}/services/${slug}`,
    title,
    description,
    ogAccent: "serviceDetail",
  });
}

/* -------------------------------------------------------- */
/* PAGE */
/* -------------------------------------------------------- */
export default async function ServicePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isServiceSlug(slug)) notFound();

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const brand = dict.services;

  const cmsSeo = await fetchServiceSeoBySlug(slug, locale);
  const seo = resolveServiceSeo(cmsSeo, dict.servicesSeo?.[slug]);

  const service = servicesData[slug];
  const itemsMap = getServiceItemsMap(slug);
  if (!service || !itemsMap) notFound();

  const title = brand.serviceTitles[slug];
  const description = brand.serviceDescriptions[slug];

  const relativePath = `/${locale}/services/${slug}`;
  const canonicalUrl = getCanonical(relativePath);
  const faqItems = seo?.faq?.length
    ? seo.faq.map((f) => ({
        question: f.question,
        answer: f.answer,
      }))
    : undefined;

  /* ---------------- Breadcrumbs ---------------- */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? relativePath,
  }));

  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? relativePath,
  }));

  /* ---------------- JSON-LD ---------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs,
    faq: faqItems,
    specific: {
      kind: "service",
      data: {
        name: seo?.h1 ?? title,
        description: seo?.intro ?? description,
        url: canonicalUrl,
      },
    },
  });

  const trustChips = dict.servicesUi.hero.trustChips;

  return (
    <main className="min-h-screen relative pt-14 md:pt-16 pb-28 md:pb-32">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BREADCRUMBS */}
        <div className="pt-5 md:pt-6 mb-6 md:mb-8" data-reveal>
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* ------------------------------------------------------
         * HERO
         * ---------------------------------------------------- */}
        <header className="relative" id="hero" data-reveal>
          <SectionHalo strength={0.16} className="top-[-64px]" />

          <div className="max-w-5xl mx-auto text-center relative">
            <div className="flex justify-center">
              <Kicker>{dict.servicesUi.hero.kicker}</Kicker>
            </div>

            <h1
              className="
                mt-4
                font-semibold tracking-[-0.03em]
                text-[clamp(2rem,5.5vw,3.25rem)]
                leading-[1.15]
                md:leading-[1.08]
                text-white
              "
              data-reveal-delay="80"
            >
              {seo?.h1 ?? title}
            </h1>

            <p
              className="mt-5 text-[14px] md:text-[17px] leading-relaxed text-white/70 max-w-3xl mx-auto"
              data-reveal-delay="140"
            >
              {seo?.intro ?? description}
            </p>
            <div
              className="mt-6 flex flex-wrap justify-center gap-2"
              data-reveal-delay="200"
            >
              {trustChips.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
              data-reveal-delay="260"
            >
              <Link
                href={`/${locale}/contact`}
                className="
                  group relative inline-flex items-center justify-center
                  h-11 px-6 rounded-full
                  bg-[#00C2C2] text-black font-medium
                  transition hover:bg-[#00e0e0]
                "
              >
                {dict.servicesUi.hero.primaryCta}
                <span className="pointer-events-none absolute -inset-4 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(0,194,194,0.28),transparent_65%)]" />
              </Link>

              <a
                href="#pricing"
                className="
                  inline-flex items-center justify-center
                  h-11 px-6 rounded-full
                  border border-white/14 bg-white/[0.03] text-white/80
                  hover:bg-white/[0.05] hover:text-white
                  transition
                "
              >
                {dict.servicesUi.hero.secondaryCta}
              </a>
            </div>

            <p
              className="mt-6 text-[12px] text-white/55"
              data-reveal-delay="320"
            >
              {dict.servicesUi.hero.note}
            </p>
          </div>

          <div className="mt-10 md:mt-12">
            <Divider />
          </div>
        </header>

        {/* ------------------------------------------------------
         * PROBLEMS
         * ---------------------------------------------------- */}
        {seo?.problems?.length ? (
          <section
            id="problems"
            className="relative mt-12 md:mt-14 mb-16 md:mb-20"
            data-reveal
          >
            <SectionHalo strength={0.12} className="top-[-40px]" />

            <SectionHeading
              kicker={dict.servicesUi.problems.kicker}
              title={dict.servicesUi.problems.title}
              subtitle={dict.servicesUi.problems.subtitle}
            />

            <div className="mt-10">
              <SoftPanel className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {seo.problems.map((problem, i) => (
                    <div
                      key={i}
                      className="
                        group relative overflow-hidden
                        rounded-2xl border border-white/10
                        bg-white/[0.03] p-6
                        transition-transform duration-300
                        hover:scale-[1.01]
                      "
                      data-reveal-delay={String(60 + i * 40)}
                    >
                      <div className="pointer-events-none absolute -inset-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-[radial-gradient(circle,rgba(0,194,194,0.14),transparent_65%)]" />

                      <div className="flex items-start gap-4">
                        <div className="mt-1 h-7 w-7 rounded-full border border-white/12 bg-white/[0.03] flex items-center justify-center text-[12px] text-white/60">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <p className="text-white/75 leading-relaxed">
                          {problem}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </SoftPanel>
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * PROCESS
         * ---------------------------------------------------- */}
        {seo?.process?.length ? (
          <section id="process" className="relative mb-16 md:mb-20" data-reveal>
            <SectionHalo strength={0.11} className="top-[-44px]" />

            <SectionHeading
              kicker={dict.servicesUi.process.kicker}
              title={dict.servicesUi.process.title}
              subtitle={dict.servicesUi.process.subtitle}
            />

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-10 items-start">
              <SoftPanel className="p-6 md:p-8">
                <ol className="space-y-5 md:space-y-6">
                  {seo.process.map((step, i) => (
                    <li
                      key={i}
                      className="
                        group relative rounded-2xl
                        border border-white/10 bg-white/[0.02]
                        p-5 md:p-6
                        transition-transform duration-300
                        hover:scale-[1.01]
                      "
                      data-reveal-delay={String(60 + i * 50)}
                    >
                      <div className="pointer-events-none absolute -inset-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-[radial-gradient(circle,rgba(0,194,194,0.12),transparent_65%)]" />

                      <div className="flex gap-4 md:gap-5">
                        <div className="shrink-0">
                          <div className="text-[#00C2C2] font-semibold text-sm md:text-base">
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div className="mt-2 h-10 w-px bg-gradient-to-b from-white/20 to-transparent mx-auto" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-white/80 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </SoftPanel>

              <div className="lg:pt-3">
                <SoftPanel className="p-6 md:p-7" data-reveal-delay="200">
                  <Kicker>{dict.servicesUi.process.side.kicker}</Kicker>
                  <p className="mt-4 text-white/72 leading-relaxed text-[14px]">
                    {dict.servicesUi.process.side.textBefore}{" "}
                    <span className="text-white">
                      {dict.servicesUi.process.side.emphasis}
                    </span>{" "}
                  </p>

                  <div className="mt-6">
                    <Divider className="opacity-80" />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {dict.servicesUi.process.side.chips.map((t) => (
                      <div
                        key={t}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] text-white/70"
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </SoftPanel>
              </div>
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * USE CASES
         * ---------------------------------------------------- */}
        {seo?.useCases?.length ? (
          <section
            id="use-cases"
            className="relative mb-16 md:mb-20"
            data-reveal
          >
            <SectionHalo strength={0.12} className="top-[-44px]" />

            <SectionHeading
              kicker={dict.servicesUi.useCases.kicker}
              title={dict.servicesUi.useCases.title}
              subtitle={dict.servicesUi.useCases.subtitle}
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {seo.useCases.map((uc, i) => (
                <div
                  key={i}
                  className="group relative"
                  data-reveal-delay={String(80 + i * 60)}
                >
                  {/* glow */}
                  <div
                    className="
              pointer-events-none absolute -inset-6 rounded-3xl
              opacity-0 group-hover:opacity-100
              transition-opacity duration-500
              blur-2xl
              bg-[radial-gradient(ellipse_at_center,rgba(0,194,194,0.16),transparent_65%)]
            "
                  />

                  {/* CARD */}
                  <div
                    className="
              relative h-full
              grid grid-rows-[auto_1fr_auto]
              rounded-3xl border border-white/10
              bg-white/[0.03] backdrop-blur-md
              p-7 md:p-8
              transition-transform duration-300
              group-hover:scale-[1.015]
            "
                  >
                    {/* HEADER */}
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                          {dict.servicesUi.useCases.itemLabel}{" "}
                          {String(i + 1).padStart(2, "0")}
                        </div>

                        <h3 className="mt-2 text-[18px] md:text-[19px] font-semibold text-white tracking-[-0.01em]">
                          {uc.title}
                        </h3>
                      </div>

                      <div
                        className="
                  mt-1 h-9 w-9 rounded-2xl
                  border border-white/10 bg-white/[0.02]
                  flex items-center justify-center
                  text-white/55 shrink-0
                "
                      >
                        {dict.servicesUi.useCases.arrow}
                      </div>
                    </div>

                    {/* DESCRIPTION (STRETCH ZONE) */}
                    <p className="mt-4 text-white/72 leading-relaxed">
                      {uc.description}
                    </p>

                    {/* DIVIDER — FIXED POSITION */}
                    <div className="pt-6">
                      <Divider className="opacity-70" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * OUTCOMES
         * ---------------------------------------------------- */}
        {seo?.outcomes?.length ? (
          <section
            id="outcomes"
            className="relative mb-16 md:mb-20"
            data-reveal
          >
            <SectionHalo strength={0.12} className="top-[-44px]" />

            <SectionHeading
              kicker={dict.servicesUi.outcomes.kicker}
              title={dict.servicesUi.outcomes.title}
              subtitle={dict.servicesUi.outcomes.subtitle}
            />
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-start">
              <SoftPanel className="p-6 md:p-8" data-reveal-delay="80">
                <Kicker>{dict.servicesUi.outcomes.side.kicker}</Kicker>
                <p className="mt-4 text-white/70 leading-relaxed text-[14px]">
                  {dict.servicesUi.outcomes.side.textBefore}{" "}
                  <span className="text-white">
                    {dict.servicesUi.outcomes.side.emphasis}
                  </span>
                  : {dict.servicesUi.outcomes.side.textAfter}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {dict.servicesUi.outcomes.side.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="text-[12px] text-white/55 uppercase tracking-[0.18em]">
                        {s.label}
                      </div>
                      <div className="mt-2 text-2xl font-semibold text-[#00C2C2]">
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>
              </SoftPanel>

              <SoftPanel className="p-6 md:p-8" data-reveal-delay="160">
                <ul className="space-y-3">
                  {seo.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="relative top-[0.65em] h-2 w-2 rounded-full bg-[#00C2C2]/85 shrink-0" />
                      <span className="text-white/78 leading-relaxed">
                        {outcome}
                      </span>
                    </li>
                  ))}
                </ul>
              </SoftPanel>
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * WHY CHOOSE
         * ---------------------------------------------------- */}
        {seo?.whyChoose?.length ? (
          <section id="why" className="relative mb-16 md:mb-20" data-reveal>
            <SectionHalo strength={0.11} className="top-[-40px]" />

            <SectionHeading
              kicker={dict.servicesUi.why.kicker}
              title={dict.servicesUi.why.title}
              subtitle={dict.servicesUi.why.subtitle}
            />

            <div className="mt-10">
              <SoftPanel className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {seo.whyChoose.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                      data-reveal-delay={String(60 + i * 50)}
                    >
                      <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                        {dict.servicesUi.why.itemLabel}{" "}
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <p className="mt-3 text-white/78 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </SoftPanel>
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * PRICING (PREMIUM CATALOG)
         * ---------------------------------------------------- */}
        <section id="pricing" className="relative" data-reveal>
          <SectionWrapper parallax>
            {/* 👇 подтягиваем секцию к предыдущей */}
            <div className="-mt-16 md:-mt-10">
              {/* HEADER */}
              <div className="text-center">
                <Kicker>{dict.servicesUi.pricing.kicker}</Kicker>

                <h2 className="mt-2 text-2xl md:text-[28px] font-semibold text-white tracking-[-0.02em]">
                  {brand.pricingTitle}
                </h2>

                <p className="mt-2 text-sm md:text-[15px] text-white/65 max-w-2xl mx-auto">
                  {dict.servicesUi.pricing.subtitle}
                </p>
              </div>

              {/* DIVIDER */}
              <div className="mt-8 md:mt-9">
                <Divider className="opacity-80" />
              </div>

              {/* CATEGORIES */}
              <div className="mt-8 md:mt-10 space-y-9 md:space-y-10">
                {service.pricing.map((category, catIndex) => {
                  const catTitle = hasCategoryTitle(category)
                    ? category.title
                    : (dict.servicesUi.pricing.fallbackCategoryTitles?.[
                        catIndex
                      ] ??
                      dict.servicesUi.pricing.fallbackCategoryTitleDefault);

                  const accentStrength = clamp(
                    0.12 + catIndex * 0.03,
                    0.12,
                    0.2,
                  );

                  return (
                    <div
                      key={catIndex}
                      data-reveal-delay={String(80 + catIndex * 60)}
                    >
                      {/* CATEGORY HEADER */}
                      <div className="flex items-end justify-between gap-6">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                            {dict.servicesUi.pricing.categoryLabel}{" "}
                            {String(catIndex + 1).padStart(2, "0")}
                          </div>
                          <div className="mt-1 text-[18px] md:text-[20px] font-semibold text-white">
                            {catTitle}
                          </div>
                        </div>

                        <div className="hidden md:flex items-center gap-2 text-[12px] text-white/55">
                          <span className="inline-flex h-2 w-2 rounded-full bg-[#00C2C2]/70" />
                          {dict.servicesUi.pricing.categoryHint}
                        </div>
                      </div>

                      {/* CARDS */}
                      <div className="mt-5 md:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {category.items.map((item) => {
                          const key = item.name as ServiceItemKey;

                          const detail = getServiceItem(
                            slug as ServiceSlug,
                            key,
                          );
                          const price = detail?.price;

                          const details =
                            brand.serviceDetails?.[key]?.deliverables ??
                            brand.serviceDetails?.[key]?.benefits ??
                            [];

                          return (
                            <Link
                              key={item.name}
                              href={`/${locale}/services/${slug}/${item.name}`}
                              className="group relative block"
                            >
                              {/* glow */}
                              <div
                                className="
      pointer-events-none absolute -inset-5 rounded-3xl
      opacity-0 group-hover:opacity-100 transition-opacity duration-500
      blur-2xl
    "
                                style={{
                                  background: `radial-gradient(
        ellipse at center,
        rgba(0,194,194,${accentStrength}),
        transparent 65%
      )`,
                                }}
                              />

                              {/* card */}
                              <div
                                className="
    relative h-full flex flex-col
    rounded-3xl border border-white/10
    bg-white/[0.035] backdrop-blur-md
    p-7
    transition-transform duration-300
    group-hover:scale-[1.02]
  "
                              >
                                {/* header */}
                                <div className="flex items-start justify-between gap-4">
                                  <h3
                                    className="
      min-h-[6.4em]
      text-[16px] font-semibold text-white tracking-[-0.01em]
      line-clamp-4
    "
                                  >
                                    {brand.serviceItems[key]}
                                  </h3>

                                  <div
                                    className="
      mt-1 h-9 w-9 rounded-2xl
      border border-white/10 bg-white/[0.02]
      flex items-center justify-center
      text-white/55 shrink-0
    "
                                  >
                                    {dict.servicesUi.pricing.cardArrow}
                                  </div>
                                </div>

                                {/* price */}
                                <div
                                  className="
    mt-3 min-h-[44px]
    flex items-baseline gap-2
    tracking-[-0.02em]
  "
                                >
                                  {/* always "from" — prices are not fixed */}
                                  <span className="text-[14px] font-medium text-white/45">
                                    {dict.pricingUi.from}
                                  </span>

                                  {price && (
                                    <>
                                      <span className="text-[26px] font-semibold text-[#00C2C2]/90">
                                        €{price.amount.toLocaleString()}
                                      </span>

                                      {price.period === "month" && (
                                        <span className="text-[13px] text-white/45">
                                          {dict.pricingUi.perMonth}
                                        </span>
                                      )}
                                    </>
                                  )}
                                </div>

                                {/* details */}
                                <div className="mt-4 min-h-[96px]">
                                  {details.length > 0 ? (
                                    <ul className="space-y-2 text-[13px] text-white/68 leading-relaxed">
                                      {details.slice(0, 3).map((d, i) => (
                                        <li key={i} className="relative pl-4">
                                          <span
                                            className="
                                                        absolute left-0 top-[0.55em]
                                                        h-1.5 w-1.5
                                                        rounded-full
                                                        bg-[#00C2C2]/70
                                                      "
                                          />
                                          <span className="block min-w-0 line-clamp-2">
                                            {d}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-[13px] text-white/55">
                                      {dict.servicesUi.pricing.cardEmptyDetails}
                                    </p>
                                  )}
                                </div>

                                {/* footer */}
                                <div className="mt-auto pt-5">
                                  <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
                                  <div className="mt-3 flex items-center justify-between text-[12px] text-white/55">
                                    <span>
                                      {dict.servicesUi.pricing.cardFooterLeft}
                                    </span>
                                    <span
                                      className="
          text-[#00C2C2]
          opacity-0 group-hover:opacity-100
          transition
        "
                                    >
                                      {brand.learnMore}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionWrapper>
        </section>

        {/* ------------------------------------------------------
         * FAQ
         * ---------------------------------------------------- */}
        {seo?.faq?.length ? (
          <section id="faq" className="mt-16 md:mt-20" data-reveal>
            <div className="max-w-3xl mx-auto">
              <SectionHeading
                kicker={dict.servicesUi.faq.kicker}
                title={dict.servicesUi.faq.title}
                subtitle={dict.servicesUi.faq.subtitle}
                align="center"
              />

              <div className="mt-10">
                <SoftPanel className="p-6 md:p-8">
                  <div className="space-y-6">
                    {seo.faq.map((f, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6"
                        data-reveal-delay={String(60 + i * 50)}
                      >
                        <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                          {dict.servicesUi.faq.itemLabel}{" "}
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <h3 className="mt-2 font-medium text-white tracking-[-0.01em]">
                          {f.question}
                        </h3>
                        <p className="mt-3 text-white/70 leading-relaxed">
                          {f.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </SoftPanel>
              </div>
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * FINAL CTA
         * ---------------------------------------------------- */}
        {seo?.cta && (
          <section className="text-center mt-16 md:mt-20" data-reveal>
            <div className="max-w-3xl mx-auto">
              <SoftPanel className="p-7 md:p-10">
                <div className="flex justify-center">
                  <Kicker>{dict.servicesUi.finalCta.kicker}</Kicker>
                </div>

                <p className="mt-5 text-[18px] md:text-[20px] text-white leading-relaxed">
                  {seo.cta}
                </p>

                <p className="mt-3 text-[13px] text-white/55">
                  {dict.servicesUi.finalCta.note}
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
                    {dict.servicesUi.finalCta.primaryCta}
                    <span className="pointer-events-none absolute -inset-4 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(0,194,194,0.26),transparent_65%)]" />
                  </Link>

                  <a
                    href="#pricing"
                    className="
                      inline-flex items-center justify-center
                      h-11 px-6 rounded-full
                      border border-white/14 bg-white/[0.03] text-white/80
                      hover:bg-white/[0.05] hover:text-white
                      transition
                    "
                  >
                    {dict.servicesUi.finalCta.secondaryCta}
                  </a>
                </div>
              </SoftPanel>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
