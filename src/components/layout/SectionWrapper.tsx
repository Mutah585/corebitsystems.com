// src/components/layout/SectionWrapper.tsx
'use client'
import { ReactNode, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  overlayOpacity?: number
  parallax?: boolean
}

export default function SectionWrapper({
  children,
  className = '',
  overlayOpacity = 0.5,
  parallax = false,
}: SectionWrapperProps) {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const style = parallax ? { y, opacity } : {}

  return (
    <motion.section
      ref={ref}
      style={style}
      className={`relative min-h-screen py-20 px-6 overflow-hidden -mt-[1px] ${className}`}
    >
      {/* Оверлей перекрывает шов между секциями */}
      

      <div className="relative z-10">
        {children}
      </div>
    </motion.section>
  )
}