// src/components/services/HomeServicesSection.tsx
"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import Services from "@/components/services/Services";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/i18n";

interface HomeServicesSectionProps {
  locale: Locale;
  dict: Dictionary["services"];
}

export default function HomeServicesSection({
  locale,
  dict,
}: HomeServicesSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [32, -6]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  const servicesHref = `/${locale}/services`;
  const aboutHref = `/${locale}/about`;

  return (
    <section className="relative py-28">
      <motion.div
        ref={sectionRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-6 lg:px-8 overflow-x-clip"
      >
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-14 max-w-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white">
            {dict.title}
          </h2>

          <p className="text-neutral-400 text-base md:text-lg leading-relaxed mt-4">
            {dict.subtitle}
          </p>

          {/* CTA — уверенный, но не агрессивный */}
          <Link
            href={servicesHref}
            className="
              inline-flex items-center gap-2 mt-7 px-5 py-2.5
              rounded-full
              border border-[#00C2C2]/40
              bg-[#00C2C2]/10 backdrop-blur-xl
              text-sm font-medium text-[#00E2E2]
              transition-all duration-300
              hover:bg-[#00C2C2]/20 hover:border-[#00E2E2]/60
              shadow-[0_0_14px_rgba(0,194,194,0.25)]
            "
          >
            {dict.learnMore}
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>

        {/* SERVICES GRID */}
        <Services t={dict} lang={locale} />

        {/* MID CTA — after services */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-16 flex justify-center"
        >
          <Link
            href={aboutHref}
            className="
              inline-flex items-center gap-2
              text-sm font-medium
              text-[#00E2E2]/90
              hover:text-[#00E2E2]
              transition-colors duration-300
            "
          >
            {dict.midCta}
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
