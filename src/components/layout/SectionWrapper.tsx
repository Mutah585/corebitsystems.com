// src/components/layout/SectionWrapper.tsx
'use client'

import { ReactNode, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  overlayOpacity?: number
  parallax?: boolean
  compact?: boolean // 👈 НОВОЕ
}

export default function SectionWrapper({
  children,
  className = '',
  overlayOpacity = 0.5,
  parallax = false,
  compact = false,
}: SectionWrapperProps) {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // 👉 Parallax ТОЛЬКО если НЕ compact
  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const style = parallax && !compact ? { y, opacity } : {}

  // 👉 Padding режим
  const paddingClass = compact ? 'py-0' : 'py-8 sm:py-12'

  return (
    <motion.section
      ref={ref}
      style={style}
      className={`
        ${paddingClass}
        ${className}
        overflow-x-clip
      `}
    >
      <div className="relative z-10">
        {children}
      </div>
    </motion.section>
  )
}
