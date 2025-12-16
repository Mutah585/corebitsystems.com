//  src/components/StatItem.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

interface StatItemProps {
  label: string
  value: string
  index: number
}

export function StatItem({ label, value, index }: StatItemProps) {
  const numeric = parseInt(value.replace(/\D+/g, ''), 10)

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
    const controls = animate(count, numeric, {
      duration: 3.2,
      ease: "easeOut",
      onComplete: () => {
        setFlash(true)
        setTimeout(() => setFlash(false), 300)
      }
    })

    return controls.stop
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, x: -60, y: 60 }}       // ⬅️ диагональ: снизу-слева
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        delay: index * 0.25,
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],                   // премиальная spring-инерция
      }}
      viewport={{ once: true }}
      className={`
        flex-1 py-6 px-4 
        flex flex-col items-center justify-center
        border-[#2a2a2a]
        ${index < 3 ? 'border-b md:border-b-0 md:border-r' : ''}
      `}
    >
      <motion.div
        animate={flash ? { scale: 1.2, color: "#4affff" } : { scale: 1, color: "#00C2C2" }}
        transition={{ duration: 0.25 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2
                   drop-shadow-[0_0_6px_rgba(0,194,194,0.25)]"
      >
        <motion.span>{animatedValue}</motion.span>
      </motion.div>

      <h3 className="text-[#bbbbbb] text-xs sm:text-sm uppercase tracking-widest">
        {label}
      </h3>
    </motion.div>
  )
}
