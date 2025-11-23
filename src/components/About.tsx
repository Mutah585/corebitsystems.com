'use client'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import type { Locale } from '@/lib/i18n'

// Типы пропсов
interface AboutProps {
  t: {
    title: string
    text: string
  }
  lang: Locale
}

export default function About({ t, lang }: AboutProps) {
  const aboutRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.6}
      className="text-[#ededed] py-8 sm:py-12"
    >
      <motion.div
        ref={aboutRef}
        style={{ y, opacity, scale }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col md:flex-row items-center justify-center gap-8"
        itemScope
        itemType="https://schema.org/Organization"
      >
        {/* Текст */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-4"
            itemProp="name"
          >
            {t.title}
          </h2>
          <p
            className="text-[#cccccc] text-base sm:text-lg leading-relaxed"
            itemProp="description"
          >
            {t.text}
          </p>
        </motion.div>

        {/* Фото */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Image
            src="/team-photo.jpg"
            alt="Corebit Systems Team"
            width={800}
            height={600}
            className="w-full h-64 md:h-80 object-cover rounded-xl shadow-xl"
            itemProp="image"
          />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}
