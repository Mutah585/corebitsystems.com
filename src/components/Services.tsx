// src/components/Services.tsx (GDPR-совместимая версия)
'use client'
import Link from 'next/link'
import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gdprCookieManager } from '@/lib/gdpr-cookies'

interface ServiceCategory {
  title: string;
  desc: string;
  icon: string;
  slug: string;
}

export default function Services() {
  const categories: ServiceCategory[] = [
    { title: 'Web Development', desc: 'Custom websites and online stores.', icon: '🌐', slug: 'web-development' },
    { title: 'Mobile Apps', desc: 'Innovative apps for all platforms.', icon: '📱', slug: 'mobile-apps' },
    { title: 'Support & Maintenance', desc: 'Reliable site and hosting care.', icon: '🛠️', slug: 'support-maintenance' },
    { title: 'IT Integrations', desc: 'Seamless CRM and API solutions.', icon: '🔗', slug: 'it-integrations' },
    { title: 'Packages', desc: 'All-in-one bundled solutions.', icon: '📦', slug: 'packages' },
  ]

  const servicesRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: servicesRef,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  
  const [visitedServices, setVisitedServices] = useState<string[]>([])

  useEffect(() => {
    // Загружаем историю посещений только если есть согласие на аналитику
    const consent = gdprCookieManager.getConsent()
    if (consent.analytics) {
      setVisitedServices(gdprCookieManager.getVisitedServices())
    }
  }, [])

  const handleServiceClick = (serviceSlug: string) => {
    // Отслеживаем посещение только с согласием на аналитику
    if (gdprCookieManager.trackServiceVisit(serviceSlug)) {
      setVisitedServices(prev => [...prev, serviceSlug])
    }
  }

  return (
    <motion.section 
      ref={servicesRef}
      style={{ opacity }}
      className="text-[#ededed] py-20 px-6 min-h-screen relative"
      aria-labelledby="services-heading"
    >
      {/* Оверлей */}
      <div className="absolute inset-0 bg-[#0a0a0a]/40 -z-10"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col h-full justify-center relative z-10">
        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            id="services-heading" 
            className="text-4xl sm:text-5xl md:text-6xl font-light text-white mb-4 tracking-tight"
          >
            Services
          </h2>
          <p className="text-[#cccccc] text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive digital solutions tailored to your business needs
          </p>
          
          {/* GDPR-совместимое персонализированное сообщение */}
          {visitedServices.length > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
              <span className="text-sm text-[#00C2C2]">
                ✨ Welcome back! You've visited {visitedServices.length} service{visitedServices.length > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </motion.div>

        {/* Сетка сервисов */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr items-stretch">
          {categories.map((category, index) => {
            const isVisited = visitedServices.includes(category.slug)
            
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex"
              >
                <Link 
                  href={`/services/${category.slug}`} 
                  aria-label={`Learn more about ${category.title}`}
                  className="block group w-full"
                  onClick={() => handleServiceClick(category.slug)}
                >
                  <div className={`
                    bg-white/5 backdrop-blur-md border rounded-2xl p-8 h-full transition-all duration-300 
                    hover:bg-white/10 hover:border-white/20 hover:transform hover:scale-105 flex flex-col
                    relative overflow-hidden
                    ${isVisited ? 'border-[#00C2C2]/30' : 'border-white/10'}
                  `}>
                    {/* GDPR-совместимый индикатор посещения */}
                    {isVisited && (
                      <div className="absolute top-3 right-3 w-2 h-2 bg-[#00C2C2] rounded-full animate-pulse"></div>
                    )}
                    
                    {/* Иконка */}
                    <div className="text-3xl mb-6 text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    
                    {/* Заголовок */}
                    <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                      {category.title}
                    </h3>
                    
                    {/* Описание */}
                    <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                      {category.desc}
                    </p>
                    
                    {/* Индикатор */}
                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300">
                      Learn more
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
            viewport={{ once: true, margin: "-50px" }}
            className="flex"
          >
            <Link 
              href="/contact" 
              className="block group w-full"
            >
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:transform hover:scale-105 flex flex-col">
                
                <div className="text-3xl mb-6 text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300">
                  💬
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  Get in touch
                </h3>
                
                <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                  Ready to start your project? Let's discuss your needs
                </p>
                
                <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300">
                  Contact us
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}