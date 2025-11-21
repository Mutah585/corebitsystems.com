'use client'

import Link from 'next/link'
import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

import SectionWrapper from '@/components/layout/SectionWrapper'
import { gdprCookieManager } from '@/lib/gdpr-cookies'

// Icons
import WebDevIcon from '@/components/icons/WebDevIcon'
import MobileIcon from '@/components/icons/MobileIcon'
import SupportIcon from '@/components/icons/SupportIcon'
import IntegrationIcon from '@/components/icons/IntegrationIcon'
import PackageIcon from '@/components/icons/PackageIcon'
import ContactIcon from '@/components/icons/ContactIcon'

interface ServiceCategory {
  title: string
  desc: string
  icon: React.FC<{ className?: string }>
  slug: string
}

interface ServicesProps {
  t: {
    title: string
    subtitle: string
    learnMore: string
    welcomeBack: string
    servicesVisited: string
    getInTouch: string
    contactUs: string
    readyToStart: string
    serviceTitles: Record<string, string>
    serviceDescriptions: Record<string, string>
  }
  lang: string
}

export default function Services({ t, lang }: ServicesProps) {
  // 🔥 Абсолютно всё из словаря — никаких "web", "mobile", "saas"
  const categories: ServiceCategory[] = [
    {
      slug: 'web-development',
      title: t.serviceTitles['web-development'],
      desc: t.serviceDescriptions['web-development'],
      icon: WebDevIcon
    },
    {
      slug: 'mobile-apps',
      title: t.serviceTitles['mobile-apps'],
      desc: t.serviceDescriptions['mobile-apps'],
      icon: MobileIcon
    },
    {
      slug: 'support-maintenance',
      title: t.serviceTitles['support-maintenance'],
      desc: t.serviceDescriptions['support-maintenance'],
      icon: SupportIcon
    },
    {
      slug: 'it-integrations',
      title: t.serviceTitles['it-integrations'],
      desc: t.serviceDescriptions['it-integrations'],
      icon: IntegrationIcon
    },
    {
      slug: 'packages',
      title: t.serviceTitles['packages'],
      desc: t.serviceDescriptions['packages'],
      icon: PackageIcon
    }
  ]

  const servicesRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: servicesRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const [visitedServices, setVisitedServices] = useState<string[]>([])

  useEffect(() => {
    const consent = gdprCookieManager.getConsent()
    if (consent.analytics) {
      setVisitedServices(gdprCookieManager.getVisitedServices())
    }
  }, [])

  const handleServiceClick = (slug: string) => {
    if (gdprCookieManager.trackServiceVisit(slug)) {
      setVisitedServices((prev) => [...prev, slug])
    }
  }

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.5}
      className="text-[#ededed] py-20"
    >
      <motion.div
        ref={servicesRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto flex flex-col h-full justify-center"
        aria-labelledby="services-heading"
      >
        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            id="services-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-light text-[#00C2C2] mb-4 tracking-tight"
          >
            {t.title}
          </h2>

          <p className="text-[#ededed] text-lg max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          {visitedServices.length > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
              <span className="text-sm text-[#00C2C2]">
                ✨ {t.welcomeBack} {visitedServices.length} {t.servicesVisited}
              </span>
            </div>
          )}
        </motion.div>

        {/* Карточки */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr items-stretch px-4 sm:px-6 lg:px-8">
          {categories.map((category, index) => {
            const isVisited = visitedServices.includes(category.slug)

            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex"
              >
                <Link
                  href={`/${lang}/services/${category.slug}`}
                  aria-label={category.title}
                  className="block group w-full"
                  onClick={() => handleServiceClick(category.slug)}
                >
                  <div
                    className={`
                      bg-white/5 backdrop-blur-md border rounded-2xl p-8 h-full transition-all duration-300 
                      hover:bg-white/10 hover:border-[#00C2C2]/50 hover:shadow-[0_0_25px_#00C2C280] 
                      hover:scale-[1.03] flex flex-col relative overflow-hidden
                      ${isVisited ? 'border-[#00C2C2]/30' : 'border-white/10'}
                    `}
                  >
                    {isVisited && (
                      <div className="absolute top-3 right-3 w-2 h-2 bg-[#00C2C2] rounded-full animate-pulse" />
                    )}

                    <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                      <category.icon className="w-12 h-12" />
                    </div>

                    <h3 className="text-xl font-semibold text-[#00C2C2] mb-3 tracking-tight">
                      {category.title}
                    </h3>

                    <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                      {category.desc}
                    </p>

                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300">
                      {t.learnMore}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}

          {/* CTA карточка */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex"
          >
            <Link href={`/${lang}/contact`} className="block group w-full">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 hover:bg-white/10 hover:border-[#00C2C2]/50 hover:shadow-[0_0_25px_#00C2C280] hover:scale-[1.03] flex flex-col">
                <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                  <ContactIcon className="w-12 h-12" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {t.getInTouch}
                </h3>

                <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                  {t.readyToStart}
                </p>

                <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300">
                  {t.contactUs}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
