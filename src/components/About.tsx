//  src/components/About.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import type { Locale } from '@/lib/i18n'

interface AboutPreviewProps {
  t: {
    eyebrow: string
    title: string
    text: string
    cta: string
  }
  lang: Locale
}

export default function About({ t, lang }: AboutPreviewProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [28, -8])
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1])

  return (
    <SectionWrapper className="py-28 sm:py-36">
      <motion.div
        ref={ref}
        style={{ y, opacity }}
        className="
          max-w-7xl mx-auto px-6 lg:px-8
          grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center
        "
      >
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          {/* eyebrow */}
          <div className="text-xs tracking-[0.3em] text-white/40 uppercase mb-4">
            {t.eyebrow}
          </div>

          <h2
            className="
              text-3xl sm:text-4xl md:text-5xl
              font-light tracking-tight
              text-[#00C2C2]
              mb-6
            "
          >
            {t.title}
          </h2>

          <p
            className="
              text-neutral-300
              text-base sm:text-lg
              leading-relaxed
              max-w-xl
              mb-10
              line-clamp-4
            "
          >
            {t.text}
          </p>

          {/* CTA */}
          <Link
            href={`/${lang}/about`}
            className="
              group relative inline-flex items-center gap-3
              px-7 py-3 rounded-full
              border border-white/10
              text-sm font-medium text-[#00C2C2]
              backdrop-blur-md
              transition-all duration-300
              hover:border-[#00C2C2]/40
            "
          >
            <span className="relative z-10">{t.cta}</span>

            <span className="relative z-10 transition-transform group-hover:translate-x-1">
              →
            </span>

            {/* subtle glow */}
            <span
              className="
                absolute inset-0 rounded-full
                bg-[#00C2C2]/15
                blur-xl opacity-0
                group-hover:opacity-100
                transition-opacity duration-500
                pointer-events-none
              "
            />
          </Link>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* soft frame */}
          <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />

          <Image
            src="/team-photo.webp"
            alt="Corebit Systems team"
            width={960}
            height={640}
            className="
              w-full h-64 sm:h-72 md:h-80
              object-cover rounded-2xl
              shadow-[0_0_80px_rgba(0,194,194,0.14)]
            "
            loading="lazy"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}
