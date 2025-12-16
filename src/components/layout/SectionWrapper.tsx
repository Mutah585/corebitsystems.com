// src/components/layout/SectionWrapper.tsx
'use client'

import { ReactNode, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  overlayOpacity?: number
  parallax?: boolean
  compact?: boolean
}

export default function SectionWrapper({
  children,
  className = '',
  overlayOpacity = 0.5,
  parallax = false,
  compact = false,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Parallax — только если НЕ compact
  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  )

  const style = parallax && !compact ? { y, opacity } : {}

  // Vertical padding
  const paddingY = compact ? 'py-0' : 'py-8 sm:py-12'

  return (
    <motion.section
      ref={ref}
      style={style}
      className={`
        ${paddingY}
        ${className}
        overflow-x-clip
      `}
    >
      {/* ✅ SAFE CONTENT WRAPPER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-10">
        {children}
      </div>
    </motion.section>
  )
}
