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

  // Parallax
  const servicesRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: servicesRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  // Analytics tracking
  const [visitedServices, setVisitedServices] = useState<string[]>([])

  useEffect(() => {
    const consent = gdprCookieManager.getConsent()
    if (consent.analytics) {
      setVisitedServices(gdprCookieManager.getVisitedServices())
    }
  }, [])

  const handleServiceClick = (slug: string) => {
    if (gdprCookieManager.trackServiceVisit(slug)) {
      setVisitedServices(prev => Array.from(new Set([...prev, slug])))
    }
  }

  return (
    <SectionWrapper parallax overlayOpacity={0.5} className="text-[#ededed] py-20">
      <motion.div
        ref={servicesRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto flex flex-col h-full justify-center"
        aria-labelledby="services-heading"
      >
        {/* HEADER */}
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

          {/* Premium Welcome Back badge */}
          {visitedServices.length > 0 && (
            <div className="
              mt-6 inline-flex items-center gap-3 px-5 py-2 
              rounded-full border border-[#00C2C2]/30 
              bg-[#00C2C2]/10 backdrop-blur-xl
              shadow-[0_0_20px_rgba(0,194,194,0.25)]
              animate-[pulseGlow_3s_ease-in-out_infinite]
            ">
              <span className="text-sm font-medium text-[#00C2C2] tracking-wide">
                {t.welcomeBack} {visitedServices.length} {t.servicesVisited}
              </span>

              <span className="
                w-3 h-3 rounded-full bg-[#00C2C2] 
                shadow-[0_0_12px_#00C2C2] animate-ping
              " />
            </div>
          )}
        </motion.div>

        {/* GRID */}
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
            gap-8 items-stretch 
            px-4 sm:px-6 lg:px-8
          "
        >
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
                  onClick={() => handleServiceClick(category.slug)}
                  className="group block w-full"
                >
                  <div
                    className={`
                      relative flex flex-col p-8 rounded-2xl h-full overflow-hidden
                      bg-[#0c0c0c]/60 backdrop-blur-xl border transition-all
                      border-[#1f1f1f]
                      hover:border-[#00C2C2]/50 hover:shadow-[0_0_35px_#00C2C280]
                      hover:scale-[1.035]
                      
                      before:absolute before:inset-0 before:rounded-2xl
                      before:opacity-0 before:transition 
                      before:bg-gradient-to-br before:from-[#00C2C210] before:to-transparent
                      group-hover:before:opacity-100

                      after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl 
                      after:border after:border-[#00C2C2]/20 after:blur-sm after:opacity-0 
                      after:transition group-hover:after:opacity-100

                      ${isVisited ? 'border-[#00C2C2]/30 shadow-[0_0_20px_#00C2C240]' : ''}
                    `}
                  >
                    {/* Glow visited dot */}
                    {isVisited && (
                      <div
                        className="
                          absolute top-3 right-3 w-3 h-3 rounded-full bg-[#00C2C2]
                          shadow-[0_0_15px_#00C2C2] 
                          animate-[visitedGlow_2.4s_ease-in-out_infinite]
                        "
                      />
                    )}

                    <div className="text-[#00C2C2] mb-6 group-hover:scale-110 transition-transform duration-300">
                      <category.icon className="w-12 h-12" />
                    </div>

                    <h3 className="text-xl font-semibold text-[#00C2C2] mb-3 tracking-tight">
                      {category.title}
                    </h3>

                    <p className="text-[#999999] text-sm leading-relaxed mb-6">
                      {category.desc}
                    </p>

                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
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

          {/* CTA CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex"
          >
            <Link href={`/${lang}/contact`} className="group block w-full">
              <div
                className="
                  relative flex flex-col p-8 rounded-2xl h-full overflow-hidden
                  bg-[#0c0c0c]/60 backdrop-blur-xl border border-[#1f1f1f] transition-all
                  hover:border-[#00C2C2]/50 hover:shadow-[0_0_35px_#00C2C280] hover:scale-[1.035]
                  before:absolute before:inset-0 before:rounded-2xl
                  before:opacity-0 before:transition before:bg-gradient-to-br 
                  before:from-[#00C2C210] before:to-transparent group-hover:before:opacity-100
                  after:absolute after:inset-0 after:rounded-2xl after:border 
                  after:border-[#00C2C2]/20 after:blur-sm after:opacity-0 
                  after:transition group-hover:after:opacity-100
                "
              >
                <div className="text-[#00C2C2] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <ContactIcon className="w-12 h-12" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {t.getInTouch}
                </h3>

                <p className="text-[#999999] text-sm leading-relaxed mb-6">
                  {t.readyToStart}
                </p>

                <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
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
