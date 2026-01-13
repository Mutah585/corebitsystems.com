// src/components/Stats.tsx
'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { StatItem } from './StatItem'
import type { Locale } from '@/lib/i18n'

interface StatsProps {
  t: {
    projects: string
    clients: string
    years: string
    countries: string
  }
  lang: Locale
}

export default function Stats({ t }: StatsProps) {
  const stats = [
    { label: t.projects, value: '50+' },
    { label: t.clients, value: '98%' },
    { label: t.years, value: '5+' },
    { label: t.countries, value: '10+' },
  ]

  const statsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.8}
      className="text-[#ededed] px-4 py-10 sm:py-14"
    >
      <motion.div
        ref={statsRef}
        style={{ y, opacity, scale }}
        className="
          max-w-7xl mx-auto
          flex flex-col md:flex-row
          text-center items-center justify-center
          overflow-x-clip
        "
      >
        {stats.map((s, index) => (
          <StatItem
            key={s.label}
            label={s.label}
            value={s.value}
            index={index}
          />
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
