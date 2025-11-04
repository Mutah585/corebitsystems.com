'use client'
import { useEffect, useState, useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'

export default function Hero() {
  // Состояние для поэтапного появления заголовка и подзаголовка
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [displayedSubtitle, setDisplayedSubtitle] = useState('')
  const [titleComplete, setTitleComplete] = useState(false)

  // Полный текст заголовка и подзаголовка
  const fullTitle = 'We build what your clients use'
  const fullSubtitle = 'Websites and mobile apps for real businesses.'

  // Реф для отслеживания прокрутки
  const heroRef = useRef(null)

  // Глобальный scrollY — используется для параллакса
  const { scrollY } = useScroll()

  // Параллакс: вертикальное смещение
  const y = useTransform(scrollY, [0, 500], [0, 50])

  // Параллакс: прозрачность
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  /**
   * Эффект поэтапного появления текста
   * Сначала заголовок, затем подзаголовок
   */
  useEffect(() => {
    let currentIndex = 0
    const titleTimer = setInterval(() => {
      if (currentIndex <= fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(titleTimer)
        setTitleComplete(true)

        let subtitleIndex = 0
        const subtitleTimer = setInterval(() => {
          if (subtitleIndex <= fullSubtitle.length) {
            setDisplayedSubtitle(fullSubtitle.slice(0, subtitleIndex))
            subtitleIndex++
          } else {
            clearInterval(subtitleTimer)
          }
        }, 30)
      }
    }, 70)

    return () => {
      clearInterval(titleTimer)
    }
  }, [])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.5} // затемнение поверх видеофона
      className="h-screen flex flex-col items-center justify-center"
    >
      {/* Контент с параллаксом */}
      <motion.div
        ref={heroRef}
        style={{ opacity, y }}
        className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center h-full justify-start pt-24 md:justify-center md:pt-0"
      >
        {/* Заголовок с поэтапным появлением */}
        <h1 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-black mb-6 uppercase tracking-wider leading-tight min-h-[1.2em]">
          <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
            {displayedTitle}
            <span
              className={`inline-block w-2 h-8 ml-1 bg-[#00C2C2] ${
                titleComplete ? 'opacity-0' : 'animate-pulse'
              }`}
            ></span>
          </span>
        </h1>

        {/* Подзаголовок с поэтапным появлением */}
        <p className="text-base sm:text-lg md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-snug min-h-[1.2em]">
          <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
            {displayedSubtitle}
            <span
              className={`inline-block w-1 h-6 ml-1 bg-[#00C2C2] ${
                displayedSubtitle === fullSubtitle ? 'animate-pulse' : 'opacity-0'
              }`}
            ></span>
          </span>
        </p>
      </motion.div>

      {/* Индикатор скролла с параллаксом */}
      <motion.div
        style={{ opacity, y }}
        className={`absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center transition-opacity duration-500 ${
          displayedSubtitle === fullSubtitle ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="text-[#00C2C2] text-3xl font-bold animate-bounce">↓</div>
        <span className="text-[#cccccc] text-xs mt-4 animate-pulse">Scroll</span>
      </motion.div>
    </SectionWrapper>
  )
}