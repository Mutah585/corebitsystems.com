'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'

// Icons
import WebDevIcon from '@/components/icons/WebDevIcon'
import MobileIcon from '@/components/icons/MobileIcon'
import IntegrationIcon from '@/components/icons/IntegrationIcon'
import SupportIcon from '@/components/icons/SupportIcon'
import PackageIcon from '@/components/icons/PackageIcon'
import ContactIcon from '@/components/icons/ContactIcon'

interface ProjectCard {
  title: string
  desc: string
  icon: React.FC<{ className?: string }>
  slug: string
}

interface ProjectsProps {
  lang: string
  t: {
    title: string
    subtitle: string
    demoCases: Record<
      'corporateSite' | 'mobileApp' | 'crmIntegration' | 'corebitSite' | 'messenger',
      { title: string; description: string }
    >
  }
}

export default function Projects({ t, lang }: ProjectsProps) {
  const projectsRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const categories: ProjectCard[] = [
    {
      title: t.demoCases.corporateSite.title,
      desc: t.demoCases.corporateSite.description,
      icon: WebDevIcon,
      slug: 'corporate-site'
    },
    {
      title: t.demoCases.mobileApp.title,
      desc: t.demoCases.mobileApp.description,
      icon: MobileIcon,
      slug: 'mobile-app'
    },
    {
      title: t.demoCases.crmIntegration.title,
      desc: t.demoCases.crmIntegration.description,
      icon: IntegrationIcon,
      slug: 'crm-integration'
    },
    {
      title: t.demoCases.corebitSite.title,
      desc: t.demoCases.corebitSite.description,
      icon: SupportIcon,
      slug: 'corebit-site'
    },
    {
      title: t.demoCases.messenger.title,
      desc: t.demoCases.messenger.description,
      icon: PackageIcon,
      slug: 'messenger'
    }
  ]

  return (
    <SectionWrapper parallax overlayOpacity={0.5} className="text-[#ededed] py-20">
      <motion.div
        ref={projectsRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto flex flex-col h-full justify-center"
        aria-labelledby="projects-heading"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            id="projects-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-light text-[#00C2C2] mb-4 tracking-tight"
          >
            {t.title}
          </h2>

          <p className="text-[#ededed] text-lg max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr items-stretch px-4 sm:px-6 lg:px-8">
          {categories.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex"
            >
              <Link
                href={`/${lang}/projects/${project.slug}`}
                aria-label={`Learn more about ${project.title}`}
                className="block group w-full"
              >
                <div
                  className="
                    bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl 
                    p-8 h-full transition-all duration-300 
                    hover:bg-white/10 hover:border-white/20 
                    hover:scale-105 flex flex-col relative overflow-hidden
                  "
                >
                  <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                    <project.icon className="w-12 h-12" />
                  </div>

                  <h3 className="text-xl font-semibold text-[#00C2C2] mb-3 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                    {project.desc}
                  </p>

                  <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 
                                  group-hover:opacity-100 transform group-hover:translate-x-1 
                                  transition-all duration-300">
                    Подробнее
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* CTA карточка */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex"
          >
            <Link href={`/${lang}/contact`} className="block group w-full">
              <div
                className="
                  bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full 
                  transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-105 
                  flex flex-col
                "
              >
                <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                  <ContactIcon className="w-12 h-12" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  Связаться
                </h3>

                <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                  Готовы начать?
                </p>

                <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 
                                group-hover:opacity-100 transform group-hover:translate-x-1 
                                transition-all duration-300">
                  Напишите нам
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
