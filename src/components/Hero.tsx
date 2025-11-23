'use client'

import { useEffect, useState } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'
import type { Locale } from '@/lib/i18n'

// Явно описываем типы пропсов
interface HeroProps {
  t: {
    title: string
    subtitle: string
    cta?: string
  }
  lang: Locale
}

export default function Hero({ t, lang }: HeroProps) {
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [displayedSubtitle, setDisplayedSubtitle] = useState('')
  const [titleComplete, setTitleComplete] = useState(false)

  const fullTitle = t.title
  const fullSubtitle = t.subtitle

  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 50])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  // key={lang} + useEffect с lang → перезапуск анимации при смене языка
  useEffect(() => {
    setDisplayedTitle('')
    setDisplayedSubtitle('')
    setTitleComplete(false)

    let i = 0
    const titleInterval = setInterval(() => {
      if (i <= fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, i))
        i++
      } else {
        clearInterval(titleInterval)
        setTitleComplete(true)

        let j = 0
        const subtitleInterval = setInterval(() => {
          if (j <= fullSubtitle.length) {
            setDisplayedSubtitle(fullSubtitle.slice(0, j))
            j++
          } else {
            clearInterval(subtitleInterval)
          }
        }, 30)
      }
    }, 70)

    return () => clearInterval(titleInterval)
  }, [lang, fullTitle, fullSubtitle])

  return (
    <div key={lang} className="relative h-screen overflow-hidden">
      <SectionWrapper
        parallax
        overlayOpacity={0.5}
        className="h-full flex flex-col justify-center relative"
      >
        <motion.div
          style={{ opacity, y }}
          className="relative z-20 max-w-5xl mx-auto px-6 text-center"
        >
          <h1 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-black mb-6 uppercase tracking-wider leading-tight">
            <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
              {displayedTitle}
              <span
                className={`inline-block w-2 h-8 ml-1 bg-[#00C2C2] ${
                  titleComplete ? 'opacity-0' : 'animate-pulse'
                }`}
              />
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-snug">
            <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
              {displayedSubtitle}
              <span
                className={`inline-block w-1 h-6 ml-1 bg-[#00C2C2] ${
                  displayedSubtitle === fullSubtitle ? 'animate-pulse' : 'opacity-0'
                }`}
              />
            </span>
          </p>

          
        </motion.div>
      </SectionWrapper>

      <motion.div
        style={{ opacity }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center transition-opacity duration-500 ${
          displayedSubtitle === fullSubtitle ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center cursor-pointer group">
          <span className="text-[#00C2C2] text-xs tracking-widest mb-3 group-hover:text-[#00C2C2] transition-colors">
            SCROLL
          </span>
          <div className="w-6 h-10 border-2 border-[#00C2C2] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#00C2C2] rounded-full mt-2 animate-scroll-dot" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
