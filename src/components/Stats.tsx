// src/components/Stats.tsx
'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Stats() {
  const stats = [
    { label: 'Projects Completed', value: '400+', itemProp: 'numberOfProjects' },
    { label: 'Successful Years', value: '15+', itemProp: 'foundingDate' },
    { label: 'Client Retention', value: '98%', itemProp: 'retentionRate' },
    { label: 'Countries', value: '30+', itemProp: 'areaServed' },
  ]

  const statsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ["start end", "end start"]
  })

  // Parallax эффекты
  const y = useTransform(scrollYProgress, [0, 1], [100, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9])

  return (
    <motion.section 
      ref={statsRef}
      style={{ opacity }}
      className="text-[#ededed] px-6 py-12 relative" // Вернул небольшой padding
      itemScope 
      itemType="https://schema.org/Organization"
    >
      {/* Затемнение для лучшей читаемости поверх глобального фона */}
      <div className="absolute inset-0 bg-[#0a0a0a]/80 -z-10"></div>
      
      <meta itemProp="name" content="Corebit Systems" />
      
      <motion.div 
        style={{ y, scale }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row text-center relative z-10"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className={`flex-1 py-8 px-4 flex flex-col items-center justify-center ${
              index < stats.length - 1 ? 'border-b md:border-b-0 md:border-r' : ''
            } border-[#333333]`}
          >
            <div 
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-2"
              itemProp={stat.itemProp}
            >
              <strong>{stat.value}</strong>
            </div>
            <h3 className="text-[#cccccc] text-xs sm:text-sm uppercase tracking-widest">
              {stat.label}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}