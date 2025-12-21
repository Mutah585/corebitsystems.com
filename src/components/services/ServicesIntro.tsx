// src/components/services/ServicesIntro.tsx
import type { ServicesSection } from "@/types/i18n";

interface ServicesIntroProps {
  t: ServicesSection;
}

export default function ServicesIntro({ t }: ServicesIntroProps) {
  return (
    <section className="relative mb-24">
      {/* Hidden SEO anchor (Layer 1 only) */}
      <h1 className="sr-only">
        Custom Software Development & System Integration Services
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
        {/* Left — What we do */}
        <div className="lg:col-span-2 space-y-6">
          <span className="block text-sm uppercase tracking-wider text-neutral-500">
            What we do
          </span>

          <h2 className="text-3xl md:text-4xl font-light text-white leading-tight">
            Engineering digital systems — <br />
            <span className="text-neutral-400">
              not just delivering features
            </span>
          </h2>

          <p className="text-neutral-300 text-lg max-w-2xl">
            Corebit Systems designs, builds, and supports digital products that
            businesses rely on daily. We focus on scalable architecture,
            predictable delivery, and long-term technical stability — creating
            systems that grow without becoming fragile or expensive to maintain.
          </p>

          <p className="text-neutral-400 max-w-2xl">
            Our work sits at the intersection of engineering, business logic, and
            operational clarity. That means fewer surprises, controlled scope,
            and solutions that remain viable years after launch — not just at
            demo stage.
          </p>
        </div>

        {/* Right — How we work */}
        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur px-6 py-8 space-y-5">
          <span className="block text-sm uppercase tracking-wider text-neutral-400">
            How we work
          </span>

          <ul className="space-y-4 text-neutral-200">
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00C2C2]" />
              <span>Architecture before interface or visuals</span>
            </li>

            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00C2C2]" />
              <span>Clear scope, milestones, and responsibility</span>
            </li>

            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00C2C2]" />
              <span>Systems designed to evolve, not be rewritten</span>
            </li>

            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00C2C2]" />
              <span>Long-term support instead of handoff chaos</span>
            </li>
          </ul>

          <p className="pt-4 text-sm text-neutral-400">
            We aim to eliminate last-minute surprises, technical debt, and
            unclear ownership — replacing them with clarity, control, and
            predictable delivery.
          </p>
        </div>
      </div>
    </section>
  );
}
