// src/components/services/ServicesIntro.tsx
import type { ServicesSection } from "@/types/i18n";

interface ServicesIntroProps {
  t: ServicesSection;
}

export default function ServicesIntro({ t }: ServicesIntroProps) {
  return (
    <section className="relative mb-24">
      {/* Hidden SEO H1 — Layer 1 only */}
      <h1 className="sr-only">{t.intro.seoH1}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
        {/* Left — What we do */}
        <div className="lg:col-span-2 space-y-6">
          <span className="block text-sm uppercase tracking-wider text-neutral-500">
            {t.intro.whatWeDoLabel}
          </span>

          <h2 className="text-3xl md:text-4xl font-light text-white leading-tight">
            {t.intro.heading.main} <br />
            <span className="text-neutral-400">
              {t.intro.heading.sub}
            </span>
          </h2>

          <p className="text-neutral-300 text-lg max-w-2xl">
            {t.intro.descriptionPrimary}
          </p>

          <p className="text-neutral-400 max-w-2xl">
            {t.intro.descriptionSecondary}
          </p>
        </div>

        {/* Right — How we work */}
        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur px-6 py-8 space-y-5">
          <span className="block text-sm uppercase tracking-wider text-neutral-400">
            {t.intro.howWeWorkLabel}
          </span>

          <ul className="space-y-4 text-neutral-200">
            {t.intro.principles.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span
                  className="
                    h-1.5 w-1.5 rounded-full bg-[#00C2C2]
                    translate-y-[0.55em]
                    flex-shrink-0
                  "
                />
                <span className="leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p className="pt-4 text-sm text-neutral-400">
            {t.intro.footerNote}
          </p>
        </div>
      </div>
    </section>
  );
}
