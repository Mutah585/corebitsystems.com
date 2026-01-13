'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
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
      icon: WebDevIcon,
    },
    {
      slug: 'mobile-apps',
      title: t.serviceTitles['mobile-apps'],
      desc: t.serviceDescriptions['mobile-apps'],
      icon: MobileIcon,
    },
    {
      slug: 'support-maintenance',
      title: t.serviceTitles['support-maintenance'],
      desc: t.serviceDescriptions['support-maintenance'],
      icon: SupportIcon,
    },
    {
      slug: 'it-integrations',
      title: t.serviceTitles['it-integrations'],
      desc: t.serviceDescriptions['it-integrations'],
      icon: IntegrationIcon,
    },
    {
      slug: 'packages',
      title: t.serviceTitles['packages'],
      desc: t.serviceDescriptions['packages'],
      icon: PackageIcon,
    },
  ]

  const [visitedServices, setVisitedServices] = useState<string[]>([])

  useEffect(() => {
    const consent = gdprCookieManager.getConsent()
    if (!consent.analytics) return

    const visited =
      gdprCookieManager.getAnalyticsData<string[]>('visited_services') ?? []

    setVisitedServices(visited)
  }, [])

  const handleServiceClick = (slug: string) => {
    const consent = gdprCookieManager.getConsent()
    if (!consent.analytics) return

    const key = 'visited_services'
    const visited =
      gdprCookieManager.getAnalyticsData<string[]>(key) ?? []

    if (!visited.includes(slug)) {
      const updated = [...visited, slug]
      gdprCookieManager.setAnalyticsData(key, updated)
      setVisitedServices(updated)
    }
  }

  return (
    <section className="space-y-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, index) => {
          const isVisited = visitedServices.includes(category.slug)

          return (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
            >
              <Link
                href={`/${lang}/services/${category.slug}`}
                onClick={() => handleServiceClick(category.slug)}
                className="group block h-full"
              >
                <div className="relative h-full">
                  {/* GLOW LAYER — Corebit v1 */}
                  <div
                    className="
                      pointer-events-none
                      absolute -inset-4 rounded-3xl
                      opacity-0 group-hover:opacity-100
                      transition-opacity duration-300
                      blur-2xl
                      bg-[radial-gradient(ellipse_at_center,rgba(0,194,194,0.35),transparent_65%)]
                    "
                  />

                  {/* CARD */}
                  <div
                    className={`
                      relative flex flex-col p-8 rounded-2xl h-full
                      bg-[#0c0c0c]/60 backdrop-blur-xl
                      border border-[#1f1f1f]
                      transition-transform transition-colors duration-300 ease-out
                      hover:border-[#00C2C2]/50
                      hover:scale-[1.03]
                      will-change-transform
                      ${isVisited ? 'border-[#00C2C2]/30' : ''}
                    `}
                  >
                    <div className="text-[#00C2C2] mb-6">
                      <category.icon className="w-12 h-12" />
                    </div>

                    <h3 className="text-xl font-semibold text-[#00C2C2] mb-3">
                      {category.title}
                    </h3>

                    <p className="text-[#999999] text-sm leading-relaxed mb-6">
                      {category.desc}
                    </p>

                    <div className="mt-auto flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {t.learnMore} →
                    </div>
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
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.45 }}
        >
          <Link href={`/${lang}/contact`} className="group block h-full">
            <div className="relative h-full">
              {/* GLOW LAYER — Corebit v1 */}
              <div
                className="
                  pointer-events-none
                  absolute -inset-4 rounded-3xl
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                  blur-2xl
                  bg-[radial-gradient(ellipse_at_center,rgba(0,194,194,0.35),transparent_65%)]
                "
              />

              <div
                className="
                  relative flex flex-col p-8 rounded-2xl h-full
                  bg-[#0c0c0c]/60 backdrop-blur-xl
                  border border-[#1f1f1f]
                  transition-transform transition-colors duration-300 ease-out
                  hover:border-[#00C2C2]/50
                  hover:scale-[1.03]
                "
              >
                <div className="text-[#00C2C2] mb-6">
                  <ContactIcon className="w-12 h-12" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {t.getInTouch}
                </h3>

                <p className="text-[#999999] text-sm mb-6">
                  {t.readyToStart}
                </p>

                <div className="mt-auto text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t.contactUs} →
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
