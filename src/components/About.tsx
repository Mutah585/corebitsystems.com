'use client'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper from '@/components/layout/SectionWrapper'

export default function About() {
  // Реф для отслеживания прокрутки этой секции
  const aboutRef = useRef(null)

  // Прогресс прокрутки относительно этой секции
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'], // когда секция входит и выходит из экрана
  })

  // Параллакс: вертикальное смещение
  const y = useTransform(scrollYProgress, [0, 1], [100, -50])

  // Параллакс: прозрачность
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  // Параллакс: масштаб
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.7} // затемнение поверх видеофона
      className="text-[#ededed]"
    >
      {/* Контент секции с параллаксом */}
      <motion.div
        ref={aboutRef}
        style={{ y, opacity, scale }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 h-full"
        itemScope
        itemType="https://schema.org/Organization"
      >
        {/* Левая колонка: текст с анимацией появления */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6"
            itemProp="name"
          >
            WHO WE ARE
          </h2>
          <p
            className="text-[#cccccc] text-base sm:text-lg leading-relaxed"
            itemProp="description"
          >
            Corebit Systems is an international IT company specializing in building, supporting,
            and administering websites and applications. We ensure stability, security, and
            continuous growth of digital solutions for businesses worldwide. Our mission is to
            be a trusted technology partner, helping companies expand, scale, and succeed in
            global markets.
          </p>
        </motion.div>

        {/* Правая колонка: фото команды с анимацией появления */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Image
            src="/team-photo.jpg"
            alt="Corebit Systems Team"
            width={800}
            height={600}
            className="w-full h-64 md:h-full object-cover rounded-lg shadow-2xl"
            itemProp="image"
          />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}