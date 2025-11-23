'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'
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

  const y = useTransform(scrollYProgress, [0, 1], [100, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.8}
      className="text-[#ededed] px-4 py-6 sm:py-8"
    >
      <motion.div
        ref={statsRef}
        style={{ y, opacity, scale }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row text-center items-center justify-center"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className={`flex-1 py-4 px-4 flex flex-col items-center justify-center ${
              index < stats.length - 1 ? 'border-b md:border-b-0 md:border-r' : ''
            } border-[#333333]`}
          >
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-2">
              <strong>{stat.value}</strong>
            </div>
            <h3 className="text-[#cccccc] text-xs sm:text-sm uppercase tracking-widest">
              {stat.label}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
