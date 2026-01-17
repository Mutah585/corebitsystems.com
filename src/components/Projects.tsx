"use client";

import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";

import WebDevIcon from "@/components/icons/WebDevIcon";
import MobileIcon from "@/components/icons/MobileIcon";
import IntegrationIcon from "@/components/icons/IntegrationIcon";
import SupportIcon from "@/components/icons/SupportIcon";
import PackageIcon from "@/components/icons/PackageIcon";

import type { ProjectsSection } from "@/types/i18n";
import type { ProjectPreview } from "@/types/project";

interface ProjectsProps {
  lang: string;
  t: ProjectsSection;
  projects?: ProjectPreview[];
}

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */

function Divider() {
  return (
    <div className="my-20 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((x, i) => (
        <li
          key={`${x}-${i}`}
          className="flex gap-3 text-sm text-[#b9b9b9] leading-relaxed"
        >
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00C2C2]/70 shrink-0" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------
 * Component
 * ---------------------------------------------------------- */

export default function Projects({ t, lang, projects }: ProjectsProps) {
  const hasProjects = Array.isArray(projects) && projects.length > 0;

  return (
    <SectionWrapper className="text-[#ededed] pt-16 pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* =========================================================
           HERO — БЕЗ REVEAL (ВАЖНО)
        ========================================================= */}
        <header className="relative mb-24 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-white/60 mb-6">
            {t.projectsUi.heroKicker}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            {t.title}
          </h1>

          <p className="mt-8 text-base sm:text-lg text-[#d8d8d8] max-w-3xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${lang}/services`}
              className="rounded-2xl px-6 py-3 bg-white/5 border border-white/10 backdrop-blur-md text-sm transition hover:bg-white/10"
            >
              {t.labels.exploreServices}
            </Link>

            <Link
              href={`/${lang}/services#pricing`}
              className="rounded-2xl px-6 py-3 border border-[#00C2C2]/30 text-[#00C2C2] text-sm transition hover:bg-white/5"
            >
              {t.labels.viewPricing}
            </Link>
          </div>
        </header>

        {/* =========================================================
           REAL PROJECTS — EDITORIAL FLOW
        ========================================================= */}
        {hasProjects && (
          <>
            <section
              data-reveal
              data-reveal-delay="40"
              className="space-y-16"
            >
              {projects!.map((p, i) => {
                if (!p?.slug || !p?.title) return null;

                return (
                  <Link
                    key={p.slug}
                    href={`/${lang}/projects/${p.slug}`}
                    className="group block"
                  >
                    <div className="grid md:grid-cols-[80px_1fr] gap-8 items-start">
                      <div className="text-xs text-white/40 tracking-widest pt-2">
                        {String(i + 1).padStart(2, "0")}
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight transition group-hover:text-[#00C2C2]">
                          {p.title}
                        </h3>

                        {typeof p.excerpt === "string" && p.excerpt.length > 0 && (
                          <p className="mt-4 text-sm sm:text-base text-[#cfcfcf] max-w-3xl leading-relaxed">
                            {p.excerpt}
                          </p>
                        )}

                        <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#00C2C2]">
                          View case
                          <span aria-hidden>→</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </section>

            <Divider />
          </>
        )}

        {/* =========================================================
           CAPABILITIES — LINEAR / ARCHITECTURAL
        ========================================================= */}
        <section className="space-y-28">

          {/* WEB */}
          <div data-reveal data-reveal-delay="80" className="grid md:grid-cols-[120px_1fr] gap-10">
            <WebDevIcon className="w-10 h-10 text-[#00C2C2]" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                {t.essays.web.title}
              </h2>
              <p className="mt-6 text-[#cfcfcf] max-w-3xl">
                {t.essays.web.body}
              </p>
              <BulletList items={t.essays.web.bullets} />
              <Link
                href={`/${lang}/services/web-development`}
                className="mt-6 inline-block text-sm text-[#00C2C2]"
              >
                {t.essays.web.cta} →
              </Link>
            </div>
          </div>

          {/* MOBILE */}
          <div data-reveal data-reveal-delay="120" className="grid md:grid-cols-[120px_1fr] gap-10">
            <MobileIcon className="w-10 h-10 text-[#00C2C2]" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                {t.essays.mobile.title}
              </h2>
              <p className="mt-6 text-[#cfcfcf] max-w-3xl">
                {t.essays.mobile.body}
              </p>
              <BulletList items={t.essays.mobile.bullets} />
              <Link
                href={`/${lang}/services/mobile-apps`}
                className="mt-6 inline-block text-sm text-[#00C2C2]"
              >
                {t.essays.mobile.cta} →
              </Link>
            </div>
          </div>

          {/* INTEGRATIONS */}
          <div data-reveal data-reveal-delay="160" className="grid md:grid-cols-[120px_1fr] gap-10">
            <IntegrationIcon className="w-10 h-10 text-[#00C2C2]" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                {t.essays.integrations.title}
              </h2>
              <p className="mt-6 text-[#cfcfcf] max-w-3xl">
                {t.essays.integrations.body}
              </p>
              <BulletList items={t.essays.integrations.bullets} />
              <Link
                href={`/${lang}/services/it-integrations`}
                className="mt-6 inline-block text-sm text-[#00C2C2]"
              >
                {t.essays.integrations.cta} →
              </Link>
            </div>
          </div>

          {/* SUPPORT */}
          <div data-reveal data-reveal-delay="200" className="grid md:grid-cols-[120px_1fr] gap-10">
            <SupportIcon className="w-10 h-10 text-[#00C2C2]" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                {t.essays.support.title}
              </h2>
              <p className="mt-6 text-[#cfcfcf] max-w-3xl">
                {t.essays.support.body}
              </p>
              <BulletList items={t.essays.support.bullets} />
              <Link
                href={`/${lang}/services/support-maintenance`}
                className="mt-6 inline-block text-sm text-[#00C2C2]"
              >
                {t.essays.support.cta} →
              </Link>
            </div>
          </div>

          {/* PACKAGES */}
          <div data-reveal data-reveal-delay="240" className="grid md:grid-cols-[120px_1fr] gap-10">
            <PackageIcon className="w-10 h-10 text-[#00C2C2]" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                {t.essays.packages.title}
              </h2>
              <p className="mt-6 text-[#cfcfcf] max-w-3xl">
                {t.essays.packages.body}
              </p>
              <BulletList items={t.essays.packages.bullets} />
              <Link
                href={`/${lang}/services/packages`}
                className="mt-6 inline-block text-sm text-[#00C2C2]"
              >
                {t.essays.packages.cta} →
              </Link>
            </div>
          </div>

        </section>

        <Divider />

        {/* =========================================================
           FINAL CTA
        ========================================================= */}
        <div data-reveal data-reveal-delay="280" className="text-center">
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center rounded-2xl px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md text-sm transition hover:bg-white/10"
          >
            {t.labels.contact}
          </Link>
          <p className="mt-4 text-xs text-white/55">
            {t.labels.contactNote}
          </p>
        </div>

      </div>
    </SectionWrapper>
  );
}
