//  src/components/Projects.tsx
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
    labels: {
      more: string
      contact: string
      ready: string
      writeUs: string
    }
  }
}

export default function Projects({ t, lang }: ProjectsProps) {
  const projectsRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start']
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
        {/* HEADER */}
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

        {/* GRID */}
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
            gap-6 auto-rows-[1fr] 
            px-4 sm:px-6 lg:px-8 overflow-x-clip
          "
        >
          {categories.map((project, index) => (
            <Link
              key={project.slug}
              href={`/${lang}/projects/${project.slug}`}
              aria-label={`${t.labels.more}: ${project.title}`}
              className="group block w-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="
                  h-full flex flex-col
                  bg-white/5 backdrop-blur-md border border-white/10 
                  rounded-2xl p-8 relative overflow-hidden
                  transition-all duration-300
                
                  hover:border-[#00C2C2]/40 
                  hover:bg-white/10 
                  hover:shadow-[0_0_26px_#00C2C260]
                  hover:scale-[1.035]
                "
              >
                {/* Icon */}
                <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                  <project.icon className="w-12 h-12" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-[#00C2C2] mb-3 tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                  {project.desc}
                </p>

                {/* CTA */}
                <div
                  className="
                    flex items-center text-[#00C2C2] text-sm font-medium 
                    opacity-0 group-hover:opacity-100 
                    transform group-hover:translate-x-1 
                    transition-all duration-300
                  "
                >
                  {t.labels.more}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            </Link>
          ))}

          {/* CTA CARD */}
          <Link
            href={`/${lang}/contact`}
            className="group block w-full"
            aria-label={t.labels.contact}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="
                h-full flex flex-col
                bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8
                transition-all duration-300
                hover:bg-white/10 hover:border-[#00C2C2]/40 hover:shadow-[0_0_26px_#00C2C260]
                hover:scale-[1.035]
              "
            >
              <div className="text-[#00C2C2] transform group-hover:scale-110 transition-transform duration-300 mb-6">
                <ContactIcon className="w-12 h-12" />
              </div>

              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                {t.labels.contact}
              </h3>

              <p className="text-[#999999] text-sm leading-relaxed mb-4 flex-grow">
                {t.labels.ready}
              </p>

              <div
                className="
                  flex items-center text-[#00C2C2] text-sm font-medium opacity-0 
                  group-hover:opacity-100 transform group-hover:translate-x-1 
                  transition-all duration-300
                "
              >
                {t.labels.writeUs}
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
