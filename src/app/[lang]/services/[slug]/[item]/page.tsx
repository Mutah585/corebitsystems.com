// src/app/[lang]/services/[slug]/[item]/page.tsx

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
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span className={["mt-[7px] h-2 w-2 rounded-full", dot].join(" ")} />
          <span className="text-white/78 leading-relaxed">{t}</span>
        </li>
      ))}
    </ul>
  );
}

type FaqLike = { question: string; answer: string };

function FaqBlock({ items }: { items: FaqLike[] }) {
  return (
    <SoftPanel className="p-6 md:p-8">
      <div className="space-y-6">
        {items.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
              FAQ {String(i + 1).padStart(2, "0")}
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
 * Mini hint: Scope boundaries (🔥, но unobtrusive)
 * ------------------------------------------------------ */
function ScopeBoundariesHint({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={[
        "mt-4 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.03)]",
        className,
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <div className="mt-[2px] h-6 w-6 rounded-xl border border-[#00C2C2]/25 bg-[#00C2C2]/10 flex items-center justify-center">
          <span className="text-[#00C2C2] text-[12px] leading-none">i</span>
        </div>

        <div className="min-w-0">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
            Scope boundaries
          </div>
          <p className="mt-1 text-[13px] text-white/65 leading-relaxed">
            We keep scope intentionally clean to protect delivery quality and predictability.
            Anything outside these boundaries is added explicitly (with impact, timeline, and cost)
            — not “quietly assumed”.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------
 * Content mapping rules
 * Layer priority: SEO → UI/dict → fallback data
 * ------------------------------------------------------ */
function deriveCommitmentText(itemKey: ServiceItemKey) {
  // потом вынесем в словарь; сейчас — дорогие «тихие» формулировки
  const base = [
    "Clear scope and a predictable operating model — no chaos maintenance.",
    "Performance, security, and stability treated as infrastructure.",
    "Structured communication: checkpoints, reports, and ownership.",
  ];

  // лёгкая специфика по типам услуг
  if (String(itemKey).includes("sla")) {
    return [
      "Defined response times and a priority queue for critical incidents.",
      "Operational discipline: triage, escalation, post-incident summaries.",
      "Long-term reliability over short-term fixes.",
    ];
  }

  if (String(itemKey).includes("hosting")) {
    return [
      "Infrastructure maintained like production infrastructure — not a hobby VPS.",
      "Backup routines, patching, hardening, monitoring, and access hygiene.",
      "Stable environments designed to reduce operational risk.",
    ];
  }

  return base;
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

  const serviceSlug = slug as ServiceSlug;
  const itemKey = item as ServiceItemKey;

  const data = getServiceItem(serviceSlug, itemKey);
  if (!data) notFound();

  const seoItem = seoItems?.[serviceSlug]?.[itemKey];

  /* --------------------------------------------------------
   * Layer priority (SEO → dict → data)
   * ------------------------------------------------------ */
  const title = seoItem?.h1 ?? section.serviceItems[itemKey] ?? data.title;

  const intro =
    seoItem?.intro ??
    section.serviceDetails?.[itemKey]?.description ??
    data.description ??
    "";

  // Сейчас servicesItemsSeo местами использует outcomes/whyChoose как «контент».
  // Мы сделаем отображение богаче и логичнее:
  const problems = seoItem?.problems ?? [];

  const process = seoItem?.process ?? [];

  const useCases = seoItem?.useCases ?? [];

  // "Business outcomes"
  const outcomes =
    seoItem?.outcomes ??
    section.serviceDetails?.[itemKey]?.benefits ??
    data.benefits ??
    [];

  // "What you get"
  const deliverables =
    section.serviceDetails?.[itemKey]?.deliverables ?? data.deliverables ?? [];

  // "Why choose / principles"
  const whyChoose = seoItem?.whyChoose ?? [];

  const notIncluded = (() => {
    // нет в словаре — делаем аккуратный, но честный блок
    if (String(itemKey).includes("support")) {
      return [
        "Marketing management or content production.",
        "Unbounded scope without prioritization or change control.",
        "Feature experiments with no objectives or success metrics.",
      ];
    }
    if (String(itemKey).includes("hosting")) {
      return [
        "Unplanned migrations without an agreed runbook.",
        "Ad-hoc access sharing or unmanaged credentials.",
        "Infrastructure changes without logging and rollback plan.",
      ];
    }
    return [
      "Undefined scope without prioritization.",
      "Work that requires product ownership from our side without alignment.",
      "Untracked changes outside the agreed process.",
    ];
  })();

  const delivery = {
    timeline:
      String(itemKey).includes("support") || String(itemKey).includes("sla")
        ? "Monthly operating cycle + incident response"
        : "Depends on scope and readiness",
    involvement: String(itemKey).includes("sla")
      ? "Structured checkpoints + escalation path"
      : "Structured checkpoints only",
    outcome: "Production-ready, maintainable system",
  };

  const price = section.servicePrices?.[itemKey] ?? data.price ?? "";

  const relativePath = `/${locale}/services/${serviceSlug}/${itemKey}`;
  const canonicalUrl = getCanonical(relativePath);

  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  // UI crumbs for Breadcrumbs component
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

  const commitments = deriveCommitmentText(itemKey);

  const accentStrength = clamp(
    0.14 + (String(itemKey).length % 4) * 0.02,
    0.14,
    0.2
  );

  const faq = (seoItem?.faq ?? []) as FaqLike[];

  return (
    <main className="min-h-screen relative pt-14 md:pt-16 pb-28 md:pb-32">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BREADCRUMBS */}
        <div className="pt-5 md:pt-6 mb-8 md:mb-10" data-reveal>
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* ------------------------------------------------------
         * HERO (No overlay. Quiet premium.)
         * ---------------------------------------------------- */}
        <header className="relative" data-reveal>
          <SectionHalo strength={accentStrength} className="top-[-72px]" />

          <div className="max-w-5xl mx-auto text-center relative">
            <div className="flex justify-center">
              <Kicker>
                {dict.services.serviceTitles?.[serviceSlug] ?? "Service"}{" "}
                <span className="text-white/35">•</span>{" "}
                {section.serviceItems[itemKey] ?? data.title}
              </Kicker>
            </div>

            <h1
              className="
                mt-5
                text-[34px] leading-[1.08]
                md:text-[48px] md:leading-[1.06]
                font-normal
                tracking-[-0.03em]
                text-white/90
                max-w-4xl mx-auto
              "
              data-reveal-delay="80"
            >
              {title}
            </h1>

            {intro ? (
              <p
                className="
                  mt-5
                  text-[14px] md:text-[16px]
                  leading-relaxed
                  text-white/65
                  max-w-3xl mx-auto
                "
                data-reveal-delay="140"
              >
                {intro}
              </p>
            ) : null}

            {/* Price as reference point (not badge) */}
            {price ? (
              <div
                className="mt-8 flex items-center justify-center gap-2 text-white/55"
                data-reveal-delay="200"
              >
                <span className="text-[12px] uppercase tracking-[0.22em]">
                  {section.labels.price}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="text-[16px] md:text-[18px] text-[#00C2C2] font-medium tracking-[-0.01em]">
                  {price}
                </span>
              </div>
            ) : null}

            {/* Primary actions */}
            <div
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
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
                Discuss your project
                <span className="pointer-events-none absolute -inset-4 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(0,194,194,0.28),transparent_65%)]" />
              </Link>

              <a
                href="#details"
                className="
                  inline-flex items-center justify-center
                  h-11 px-6 rounded-full
                  border border-white/14 bg-white/[0.03] text-white/80
                  hover:bg-white/[0.05] hover:text-white
                  transition
                "
              >
                View scope
              </a>
            </div>

            <p
              className="mt-6 text-[12px] text-white/50"
              data-reveal-delay="320"
            >
              Clear scope. Controlled risk. Predictable delivery.
            </p>
          </div>

          <div className="mt-10 md:mt-12">
            <Divider />
          </div>
        </header>

        {/* ------------------------------------------------------
         * EXEC SUMMARY (Premium panel)
         * ---------------------------------------------------- */}
        <section className="relative mt-12 md:mt-14 mb-16 md:mb-20" data-reveal>
          <SectionHalo strength={0.11} className="top-[-48px]" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 lg:gap-10 items-start">
            <SoftPanel className="p-6 md:p-8">
              <Kicker>Executive summary</Kicker>

              <h2 className="mt-4 text-[20px] md:text-[22px] font-medium text-white tracking-[-0.02em]">
                What this deliverable is designed to achieve
              </h2>

              <p className="mt-4 text-white/70 leading-relaxed text-[14px] md:text-[15px] max-w-2xl">
                This page describes a specific scope item inside our{" "}
                <span className="text-white">
                  {dict.services.serviceTitles?.[serviceSlug] ?? "service"}
                </span>{" "}
                offering. It is built for businesses that want{" "}
                <span className="text-white">control</span>: clear boundaries,
                measurable outcomes, and a system that remains maintainable after
                launch.
              </p>

              <div className="mt-7">
                <Divider className="opacity-80" />
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                <StatPill label="Approach" value="Business-first engineering" />
                <StatPill label="Focus" value="Stability & outcomes" />
                <StatPill label="Delivery" value="Predictable checkpoints" />
              </div>
            </SoftPanel>

            <SoftPanel className="p-6 md:p-7" data-reveal-delay="120">
              <Kicker>Commitments</Kicker>
              <p className="mt-4 text-white/70 leading-relaxed text-[14px]">
                The default operating model:
              </p>

              <div className="mt-5">
                <BulletList items={commitments} tone="cyan" />
              </div>

              <div className="mt-7">
                <Divider className="opacity-80" />
              </div>

              <div className="mt-5 text-[12px] text-white/50 leading-relaxed">
                If you need a different operating model (SLA, extended coverage,
                or strict compliance), we define it explicitly before starting.
              </div>
            </SoftPanel>
          </div>

          <div className="mt-12">
            <Divider />
          </div>
        </section>

        {/* ------------------------------------------------------
         * PROBLEMS / PROCESS / USE CASES
         * (If present in SEO layer)
         * ---------------------------------------------------- */}
        {(problems.length > 0 || process.length > 0 || useCases.length > 0) && (
          <section className="relative mb-16 md:mb-20" data-reveal>
            <SectionHalo strength={0.12} className="top-[-44px]" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
              {/* Problems */}
              {problems.length > 0 ? (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>Signal</Kicker>
                  <h3 className="mt-4 text-[18px] font-medium text-white">
                    The friction we remove
                  </h3>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    Common operational issues this scope item addresses.
                  </p>

                  <div className="mt-5">
                    <BulletList items={problems} tone="muted" />
                  </div>
                </SoftPanel>
              ) : null}

              {/* Process */}
              {process.length > 0 ? (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>Execution</Kicker>
                  <h3 className="mt-4 text-[18px] font-medium text-white">
                    Delivery flow
                  </h3>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    A calm, controlled sequence with clear checkpoints.
                  </p>

                  <ol className="mt-5 space-y-4">
                    {process.map((s, i) => (
                      <li
                        key={i}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                          Step {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-2 text-white/78 leading-relaxed">
                          {s}
                        </div>
                      </li>
                    ))}
                  </ol>
                </SoftPanel>
              ) : null}

              {/* Use cases */}
              {useCases.length > 0 ? (
                <SoftPanel className="p-6 md:p-7">
                  <Kicker>Fit</Kicker>
                  <h3 className="mt-4 text-[18px] font-medium text-white">
                    Typical scenarios
                  </h3>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    Where this scope delivers the strongest leverage.
                  </p>

                  <div className="mt-5 space-y-4">
                    {useCases.map((uc, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                          Use case {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="mt-2 text-white font-medium">
                          {uc.title}
                        </div>
                        <div className="mt-2 text-white/70 leading-relaxed">
                          {uc.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </SoftPanel>
              ) : null}
            </div>

            <div className="mt-12">
              <Divider />
            </div>
          </section>
        )}

        {/* ------------------------------------------------------
         * DETAILS (Outcomes + Deliverables + Why choose + Not included)
         * ---------------------------------------------------- */}
        <section id="details" className="relative mb-16 md:mb-20" data-reveal>
          <SectionHalo strength={0.12} className="top-[-44px]" />

          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <Kicker>Scope clarity</Kicker>
              <h2 className="mt-3 text-2xl md:text-[28px] font-medium text-white tracking-[-0.02em]">
                What you get — and what you don’t
              </h2>
              <p className="mt-3 text-sm md:text-[15px] text-white/65 leading-relaxed max-w-2xl mx-auto">
                Executive-level clarity prevents surprises. This section defines
                deliverables, outcomes, and boundaries.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
              {/* Outcomes */}
              {outcomes.length > 0 ? (
                <SoftPanel className="p-6 md:p-8">
                  <Kicker>Impact</Kicker>
                  <h3 className="mt-4 text-[18px] md:text-[19px] font-medium text-white">
                    {section.labels.whyItMatters}
                  </h3>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    Business outcomes you should be able to feel in operations,
                    speed, and reliability.
                  </p>

                  <div className="mt-5">
                    <BulletList items={outcomes} tone="cyan" />
                  </div>

                  {whyChoose.length > 0 ? (
                    <>
                      <div className="mt-8">
                        <Divider className="opacity-80" />
                      </div>
                      <div className="mt-6">
                        <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                          Principles
                        </div>
                        <div className="mt-3 space-y-3">
                          {whyChoose.map((w, i) => (
                            <div
                              key={i}
                              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                            >
                              <div className="text-white/78 leading-relaxed">
                                {w}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : null}
                </SoftPanel>
              ) : null}

              {/* Deliverables + Not included */}
              <SoftPanel className="p-6 md:p-8">
                <Kicker>Scope</Kicker>

                <h3 className="mt-4 text-[18px] md:text-[19px] font-medium text-white">
                  {section.labels.whatYouGet}
                </h3>

                {deliverables.length > 0 ? (
                  <div className="mt-5">
                    <BulletList items={deliverables} tone="muted" />
                  </div>
                ) : (
                  <p className="mt-5 text-white/55 leading-relaxed">
                    Deliverables depend on the exact variant. We confirm the
                    checklist before execution.
                  </p>
                )}

                {/* 🔥 Mini hint (Scope boundaries) */}
                <ScopeBoundariesHint />

                <div className="mt-8">
                  <Divider className="opacity-80" />
                </div>

                <div className="mt-6">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                    Intentionally not included
                  </div>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    This keeps scope clean and risk controlled. Anything outside
                    this list can be added explicitly.
                  </p>

                  <div className="mt-5">
                    <BulletList items={notIncluded} tone="muted" />
                  </div>
                </div>
              </SoftPanel>
            </div>
          </div>

          <div className="mt-12">
            <Divider />
          </div>
        </section>

        {/* ------------------------------------------------------
         * DELIVERY EXPECTATIONS
         * ---------------------------------------------------- */}
        <section className="relative mb-16 md:mb-20" data-reveal>
          <SectionHalo strength={0.11} className="top-[-44px]" />

          <div className="max-w-6xl mx-auto">
            <SoftPanel className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <Kicker>Operations</Kicker>
                  <h2 className="mt-3 text-2xl md:text-[26px] font-medium text-white tracking-[-0.02em]">
                    Typical delivery expectations
                  </h2>
                  <p className="mt-3 text-white/65 leading-relaxed max-w-2xl">
                    A premium engagement is defined by operating discipline:
                    communication, change control, and predictable execution.
                  </p>
                </div>

                {price ? (
                  <div className="md:text-right">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                      Starting from
                    </div>
                    <div className="mt-2 text-[18px] md:text-[20px] text-[#00C2C2] font-medium tracking-[-0.01em]">
                      {price}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-8">
                <Divider className="opacity-80" />
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                    Timeline
                  </div>
                  <div className="mt-2 text-white/78 leading-relaxed">
                    {delivery.timeline}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                    Client involvement
                  </div>
                  <div className="mt-2 text-white/78 leading-relaxed">
                    {delivery.involvement}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                    Outcome
                  </div>
                  <div className="mt-2 text-white/78 leading-relaxed">
                    {delivery.outcome}
                  </div>
                </div>
              </div>
            </SoftPanel>
          </div>
        </section>

        {/* ------------------------------------------------------
         * FAQ (if present)
         * ---------------------------------------------------- */}
        {faq.length > 0 ? (
          <section className="mt-2 mb-16 md:mb-20" data-reveal>
            <div className="max-w-4xl mx-auto">
              <div className="text-center">
                <Kicker>Clarity</Kicker>
                <h2 className="mt-3 text-2xl md:text-[28px] font-medium text-white tracking-[-0.02em]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-white/65 leading-relaxed max-w-2xl mx-auto">
                  Short, precise answers — the way executives prefer.
                </p>
              </div>

              <div className="mt-10">
                <FaqBlock items={faq} />
              </div>
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------------
         * FINAL CTA
         * ---------------------------------------------------- */}
        <section className="text-center mt-2" data-reveal>
          <div className="max-w-4xl mx-auto">
            <SoftPanel className="p-7 md:p-10">
              <div className="flex justify-center">
                <Kicker>Next step</Kicker>
              </div>

              <p className="mt-5 text-[18px] md:text-[20px] text-white/85 leading-relaxed max-w-3xl mx-auto">
                If you want a scope item that is engineered for{" "}
                <span className="text-white">control</span>, not surprises —
                we’ll propose the safest path to execution and a clear operating
                model.
              </p>

              <p className="mt-3 text-[13px] text-white/55">
                No obligations. Clear scope. Predictable delivery.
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
                  Contact us
                  <span className="pointer-events-none absolute -inset-4 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(0,194,194,0.26),transparent_65%)]" />
                </Link>

                <a
                  href={`/${locale}/services/${serviceSlug}`}
                  className="
                    inline-flex items-center justify-center
                    h-11 px-6 rounded-full
                    border border-white/14 bg-white/[0.03] text-white/80
                    hover:bg-white/[0.05] hover:text-white
                    transition
                  "
                >
                  Back to service
                </a>
              </div>
            </SoftPanel>
          </div>
        </section>

        {/* Footer spacer */}
        <div className="mt-16">
          <Divider className="opacity-60" />
        </div>
      </div>
    </main>
  );
}
