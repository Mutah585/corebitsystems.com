// src/app/[lang]/about/AboutPageClient.tsx
'use client'

import { motion } from 'framer-motion'
import {
  Target,
  Layers,
  ShieldCheck,
  Handshake,
  Globe,
  CheckCircle2,
  Cpu,
} from 'lucide-react'

import type { Dictionary } from '@/types/i18n'

/* -------------------------------------------------------- */
/* TYPES */
interface Props {
  about: Dictionary['about']
}

/* -------------------------------------------------------- */
/* COMPONENT */
export default function AboutPageClient({ about }: Props) {
  const { title, intro, sections } = about

  const sectionIcons = [Target, Layers, ShieldCheck, Handshake, Globe]

  return (
    <>
      {/* HERO */}
      <section className="max-w-4xl mx-auto px-4 text-center mb-20 sm:mb-28">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl font-light text-[#00C2C2] mb-5"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-base sm:text-xl text-[#cfcfcf] leading-relaxed"
        >
          {intro}
        </motion.p>
      </section>

      {/* ENGINEERING PRINCIPLES */}
      {sections.principles && (
        <section className="max-w-6xl mx-auto px-4 mb-24 sm:mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xl sm:text-3xl font-light text-[#00E2E2] mb-8 sm:mb-10 text-center"
          >
            {sections.principles.title}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {sections.principles.items.map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 sm:px-6 sm:py-5 hover:border-[#00C2C2]/40 transition-colors"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <Cpu size={18} className="mt-0.5 text-[#00C2C2] shrink-0" />
                  <p className="text-sm sm:text-base text-[#cfcfcf] leading-relaxed">
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* CORE SECTIONS */}
      <section className="max-w-5xl mx-auto px-4 space-y-20 sm:space-y-24">
        {[
          sections.approach,
          sections.services,
          sections.engineering,
          sections.partnership,
          sections.global,
        ].map((block, i) => {
          const Icon = sectionIcons[i]

          return (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6 items-start sm:items-center"
            >
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl shrink-0 border border-[#00C2C2]/30 bg-[#00C2C2]/10 text-[#00E2E2]">
                <Icon size={20} />
              </div>

              <div>
                <h2 className="text-lg sm:text-3xl font-light text-[#00E2E2] mb-2 sm:mb-3">
                  {block.title}
                </h2>
                <p className="text-sm sm:text-lg text-[#cccccc] leading-relaxed">
                  {block.text}
                </p>
              </div>
            </motion.div>
          )
        })}

        {/* WHY US */}
        <div>
          <h2 className="text-xl sm:text-3xl font-light text-[#00E2E2] mb-6 sm:mb-8">
            {sections.whyUs.title}
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sections.whyUs.items.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 sm:px-5 sm:py-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <CheckCircle2 size={18} className="mt-0.5 text-[#00C2C2] shrink-0" />
                  <span className="text-sm sm:text-base text-[#f2f2f2]">
                    {item}
                  </span>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center pt-16 sm:pt-24">
          <h2 className="text-2xl sm:text-3xl font-light text-[#00C2C2] mb-4">
            {sections.cta.title}
          </h2>
          <p className="text-base sm:text-lg text-[#cfcfcf] max-w-3xl mx-auto">
            {sections.cta.text}
          </p>
        </div>
      </section>
    </>
  )
}
