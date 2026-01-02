//  src/components/StatItem.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from 'framer-motion'

interface StatItemProps {
  label: string
  value: string
  index: number
}

export function StatItem({ label, value, index }: StatItemProps) {
  const numeric = parseInt(value.replace(/\D+/g, ''), 10)

  const ref = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(ref, {
    margin: '-20% 0px -20% 0px', // старт чуть раньше, без дёрганья
  })

  const count = useMotionValue(0)

  const animatedValue = useTransform(count, latest =>
    value.endsWith('+')
      ? `${Math.floor(latest)}+`
      : value.endsWith('%')
      ? `${Math.floor(latest)}%`
      : Math.floor(latest).toString()
  )

  const [flash, setFlash] = useState(false)

  useEffect(() => {
    if (!isInView) return

    count.set(0)

    const controls = animate(count, numeric, {
      duration: 2.6,
      ease: 'easeOut',
      onComplete: () => {
        setFlash(true)
        setTimeout(() => setFlash(false), 220)
      },
    })

    return controls.stop
  }, [isInView, numeric])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40, y: 40 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -40, y: 40 }}
      transition={{
        delay: index * 0.18,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`
        flex-1 py-6 px-4
        flex flex-col items-center justify-center
        border-[#2a2a2a]
        ${index < 3 ? 'border-b md:border-b-0 md:border-r' : ''}
      `}
    >
      <motion.div
        animate={
          flash
            ? { scale: 1.15, color: '#4affff' }
            : { scale: 1, color: '#00C2C2' }
        }
        transition={{ duration: 0.22 }}
        className="
          text-3xl sm:text-4xl md:text-5xl font-bold mb-2
          drop-shadow-[0_0_6px_rgba(0,194,194,0.25)]
        "
      >
        <motion.span>{animatedValue}</motion.span>
      </motion.div>

      <h3 className="text-[#bbbbbb] text-xs sm:text-sm uppercase tracking-widest">
        {label}
      </h3>
    </motion.div>
  )
}

