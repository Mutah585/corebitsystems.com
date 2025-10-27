// src/components/About.tsx
'use client'
import Image from "next/image"
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function About() {
  const aboutRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  })

  // Parallax эффекты
  const y = useTransform(scrollYProgress, [0, 1], [100, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9])

  return (
    <motion.section 
      ref={aboutRef}
      style={{ opacity }}
      className="text-[#ededed] py-20 px-6 min-h-screen relative"
      itemScope 
      itemType="https://schema.org/Organization"
    >
      {/* Затемнение для читаемости поверх глобального фона */}
      <div className="absolute inset-0 bg-[#0a0a0a]/70 -z-10"></div>
      
      <motion.div 
        style={{ y, scale }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 h-full relative z-10"
      >
        {/* Текстовая часть с анимацией */}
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

        {/* Фото команды с анимацией */}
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
    </motion.section>
  )
}