'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'

export default function Stats() {
  // Массив статистических показателей
  const stats = [
    { label: 'Projects Completed', value: '50+', itemProp: 'numberOfProjects' },
    { label: 'Successful Years', value: '5+', itemProp: 'foundingDate' },
    { label: 'Client Retention', value: '98%', itemProp: 'retentionRate' },
    { label: 'Countries', value: '10+', itemProp: 'areaServed' },
  ]

  // Реф для отслеживания прокрутки этой секции
  const statsRef = useRef(null)

  // Прогресс прокрутки относительно этой секции
  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ['start end', 'end start'],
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
      overlayOpacity={0.8} // затемнение поверх видеофона
      className="text-[#ededed] px-4 py-6 sm:py-8"
    >
      {/* Семантический блок Schema.org */}
      <meta itemProp="name" content="Corebit Systems" />
      <motion.div
        ref={statsRef}
        style={{ y, opacity, scale }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row text-center items-center justify-center"

        itemScope
        itemType="https://schema.org/Organization"
      >
        {/* Карточки статистики */}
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
            {/* Значение */}
            <div
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-2"
              itemProp={stat.itemProp}
            >
              <strong>{stat.value}</strong>
            </div>

            {/* Подпись */}
            <h3 className="text-[#cccccc] text-xs sm:text-sm uppercase tracking-widest">
              {stat.label}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}