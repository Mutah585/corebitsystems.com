"use client";

import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";

import WebDevIcon from "@/components/icons/WebDevIcon";
import MobileIcon from "@/components/icons/MobileIcon";
import IntegrationIcon from "@/components/icons/IntegrationIcon";
import SupportIcon from "@/components/icons/SupportIcon";
import PackageIcon from "@/components/icons/PackageIcon";

interface ProjectsProps {
  lang: string;
  t: {
    title: string;
    subtitle: string;

    labels: {
      exploreServices: string;
      viewPricing: string;
      contact: string;
      contactNote: string;
      futureCases: string;
      futureCasesNote: string;
    };

    essays: {
      web: { title: string; body: string; bullets: string[]; cta: string };
      mobile: { title: string; body: string; bullets: string[]; cta: string };
      integrations: {
        title: string;
        body: string;
        bullets: string[];
        cta: string;
      };
      support: { title: string; body: string; bullets: string[]; cta: string };
      packages: { title: string; body: string; bullets: string[]; cta: string };
    };

    systemThinking: {
      kicker: string;
      title: string;
      body: string;
      principles: Array<{ title: string; description: string }>;
    };
  };
}

function SoftDivider() {
  return (
    <div className="my-16 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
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

export default function Projects({ t, lang }: ProjectsProps) {
  return (
    <SectionWrapper
      className="text-[#ededed] pt-12 pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* -------------------------------------------------------------
           HERO
        ------------------------------------------------------------- */}
        <div data-reveal data-reveal-delay="0" className="relative mb-8">
          <div
            className="
              absolute inset-0 -z-10
              rounded-[32px]
              bg-gradient-to-b
              from-[#00C2C2]/18
              via-black/14
              to-black/25
              backdrop-blur-[1px]
            "
          />

          <header className="relative z-10 text-center px-6 py-10">
            <p className="text-xs uppercase tracking-[0.26em] text-white/60 mb-4">
              Projects
            </p>

            <h1
              id="projects-heading"
              className="
                text-4xl sm:text-5xl md:text-6xl
                font-semibold tracking-tight
                text-white
                drop-shadow-[0_4px_32px_rgba(0,0,0,0.65)]
              "
            >
              {t.title}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#d8d8d8] max-w-3xl mx-auto leading-relaxed">
              {t.subtitle}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={`/${lang}/services`}
                className="
                  inline-flex items-center justify-center
                  rounded-2xl px-6 py-3
                  bg-white/5 border border-white/10 backdrop-blur-md
                  text-[#ededed] text-sm font-medium
                  transition-all duration-300
                  hover:bg-white/10 hover:border-[#00C2C2]/35 hover:shadow-[0_0_24px_#00C2C230]
                "
              >
                {t.labels.exploreServices}
              </Link>

              <Link
                href={`/${lang}/services#pricing`}
                className="
                  inline-flex items-center justify-center
                  rounded-2xl px-6 py-3
                  bg-transparent border border-[#00C2C2]/25
                  text-[#00C2C2] text-sm font-medium
                  transition-all duration-300
                  hover:border-[#00C2C2]/45 hover:bg-white/5 hover:shadow-[0_0_24px_#00C2C220]
                "
              >
                {t.labels.viewPricing}
              </Link>
            </div>
          </header>
        </div>

        <SoftDivider />

        {/* -------------------------------------------------------------
           CAPABILITY ESSAYS
        ------------------------------------------------------------- */}
        <div className="space-y-20">
          {/* WEB */}
          <section
            data-reveal
            data-reveal-delay="40"
            className="grid lg:grid-cols-[120px_1fr] gap-8"
          >
            <div className="flex lg:justify-center">
              <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-[#00C2C2]">
                <WebDevIcon className="w-8 h-8" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                {t.essays.web.title}
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#cfcfcf] leading-relaxed max-w-3xl">
                {t.essays.web.body}
              </p>

              <BulletList items={t.essays.web.bullets} />

              <div className="mt-8">
                <Link
                  href={`/${lang}/services/web-development`}
                  className="
                    inline-flex items-center gap-2
                    text-sm font-medium text-[#00C2C2]
                    transition-all duration-300
                    hover:opacity-90
                  "
                >
                  {t.essays.web.cta}
                  <span aria-hidden className="translate-y-[1px]">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* MOBILE */}
          <section
            data-reveal
            data-reveal-delay="80"
            className="relative"
          >
            <div className="absolute inset-0 rounded-[28px] bg-white/3 border border-white/10 backdrop-blur-md" />
            <div className="relative p-8 sm:p-10">
              <div className="flex items-start gap-6">
                <div className="h-14 w-14 rounded-2xl bg-black/20 border border-white/10 flex items-center justify-center text-[#00C2C2] shrink-0">
                  <MobileIcon className="w-8 h-8" />
                </div>

                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                    {t.essays.mobile.title}
                  </h2>

                  <p className="mt-5 text-sm sm:text-base text-[#cfcfcf] leading-relaxed max-w-3xl">
                    {t.essays.mobile.body}
                  </p>

                  <BulletList items={t.essays.mobile.bullets} />

                  <div className="mt-8">
                    <Link
                      href={`/${lang}/services/mobile-apps`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#00C2C2] hover:opacity-90 transition"
                    >
                      {t.essays.mobile.cta}
                      <span aria-hidden className="translate-y-[1px]">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INTEGRATIONS */}
          <section
            data-reveal
            data-reveal-delay="120"
            className="grid lg:grid-cols-2 gap-10 items-start"
          >
            <div className="flex gap-6">
              <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-[#00C2C2] shrink-0">
                <IntegrationIcon className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                  {t.essays.integrations.title}
                </h2>

                <p className="mt-5 text-sm sm:text-base text-[#cfcfcf] leading-relaxed">
                  {t.essays.integrations.body}
                </p>

                <div className="mt-7 h-px w-full bg-white/10" />

                <div className="mt-7">
                  <Link
                    href={`/${lang}/services/it-integrations`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#00C2C2] hover:opacity-90 transition"
                  >
                    {t.essays.integrations.cta}
                    <span aria-hidden className="translate-y-[1px]">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white/5 border border-white/10 backdrop-blur-md p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                Typical outcomes
              </p>
              <BulletList items={t.essays.integrations.bullets} />
            </div>
          </section>

          {/* SUPPORT */}
          <section
            data-reveal
            data-reveal-delay="160"
            className="relative"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-[#00C2C2]">
                <SupportIcon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                {t.essays.support.title}
              </h2>
            </div>

            <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
              <div>
                <p className="text-sm sm:text-base text-[#cfcfcf] leading-relaxed max-w-3xl">
                  {t.essays.support.body}
                </p>

                <BulletList items={t.essays.support.bullets} />

                <div className="mt-8">
                  <Link
                    href={`/${lang}/services/support-maintenance`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#00C2C2] hover:opacity-90 transition"
                  >
                    {t.essays.support.cta}
                    <span aria-hidden className="translate-y-[1px]">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              <div className="rounded-[28px] bg-black/20 border border-white/10 p-7">
                <p className="text-sm text-white/80 leading-relaxed">
                  Long-term ownership is a technical decision. Support is not a
                  “service add-on” — it is part of delivery quality.
                </p>
                <div className="mt-6 h-px w-full bg-white/10" />
                <p className="mt-6 text-xs uppercase tracking-[0.22em] text-white/55">
                  Operational focus
                </p>
                <p className="mt-3 text-sm text-[#b9b9b9] leading-relaxed">
                  Monitoring • incident response • updates • performance •
                  security hardening
                </p>
              </div>
            </div>
          </section>

          {/* PACKAGES */}
          <section
            data-reveal
            data-reveal-delay="200"
            className="rounded-[28px] bg-white/5 border border-white/10 backdrop-blur-md p-8 sm:p-10"
          >
            <div className="flex items-start gap-6">
              <div className="h-14 w-14 rounded-2xl bg-black/20 border border-white/10 flex items-center justify-center text-[#00C2C2] shrink-0">
                <PackageIcon className="w-8 h-8" />
              </div>

              <div className="min-w-0">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
                  {t.essays.packages.title}
                </h2>

                <p className="mt-5 text-sm sm:text-base text-[#cfcfcf] leading-relaxed max-w-3xl">
                  {t.essays.packages.body}
                </p>

                <div className="mt-7 grid lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Why packages work
                    </p>
                    <BulletList items={t.essays.packages.bullets} />
                  </div>

                  <div className="rounded-[24px] bg-black/20 border border-white/10 p-7">
                    <p className="text-sm text-white/80 leading-relaxed">
                      Packages are not “bundles”. They are a way to keep scope
                      measurable and delivery predictable — especially when
                      speed matters.
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/${lang}/services/packages`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#00C2C2] hover:opacity-90 transition"
                      >
                        {t.essays.packages.cta}
                        <span aria-hidden className="translate-y-[1px]">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <SoftDivider />

        {/* SYSTEM THINKING */}
        <section
          data-reveal
          data-reveal-delay="240"
          className="rounded-[32px] bg-black/22 border border-white/10 backdrop-blur-md p-8 sm:p-10"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-white/55">
            {t.systemThinking.kicker}
          </p>

          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
            {t.systemThinking.title}
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#cfcfcf] leading-relaxed max-w-4xl">
            {t.systemThinking.body}
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {t.systemThinking.principles.map((p, i) => (
              <div
                key={`${p.title}-${i}`}
                className="rounded-[24px] bg-white/5 border border-white/10 p-6"
              >
                <h3 className="text-sm font-semibold text-[#ededed] tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[#b9b9b9] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FUTURE CASES */}
        <div
                    className="mt-16 rounded-[28px] bg-white/3 border border-white/10 p-8"
        >
          <p className="text-sm font-semibold text-[#ededed]">
            {t.labels.futureCases}
          </p>
          <p className="mt-2 text-sm text-[#b9b9b9] leading-relaxed">
            {t.labels.futureCasesNote}
          </p>
        </div>

        {/* FINAL CTA */}
        <div className="mt-14 text-center">
          <Link
            href={`/${lang}/contact`}
            className="
              inline-flex items-center justify-center
              rounded-2xl px-7 py-3.5
              bg-white/5 border border-white/10 backdrop-blur-md
              text-[#ededed] text-sm font-medium
              transition-all duration-300
              hover:bg-white/10 hover:border-[#00C2C2]/35 hover:shadow-[0_0_24px_#00C2C230]
            "
          >
            {t.labels.contact}
          </Link>
          <p className="mt-3 text-xs text-white/55">{t.labels.contactNote}</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
