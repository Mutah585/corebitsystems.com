// src/components/Services.tsx
'use client'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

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
  
  // Parallax эффекты
  const y = useTransform(scrollYProgress, [0, 1], [100, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9])

  return (
    <motion.section 
      ref={servicesRef}
      style={{ opacity }}
      className="text-[#ededed] py-16 px-6 min-h-screen relative"
      aria-labelledby="services-heading"
    >
      {/* Оверлей */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 to-[#1a1a1a]/80 -z-10"></div>
      
      <motion.div 
        style={{ y, scale }}
        className="max-w-7xl mx-auto flex flex-col h-full justify-center relative z-10"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          id="services-heading" 
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#00C2C2] text-center mb-4"
        >
          Our Services
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center text-lg text-[#cccccc] mb-12"
        >
          Discover our comprehensive digital solutions
        </motion.p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {categories.map((category, index) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Link 
                href={`/services/${category.slug}`} 
                aria-label={`Learn more about ${category.title}`}
              >
                <motion.div 
                  className="bg-[#1a1a1a]/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-[#00C2C2]/20 hover:bg-[#00C2C2] hover:text-[#0a0a0a] hover:shadow-xl hover:border-[#00C2C2] transition-all duration-300 transform will-change-transform"
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5
                  }}
                >
                  <motion.div 
                    className="text-5xl mb-6 flex justify-center"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4 text-center">{category.title}</h3>
                  <p className="text-[#cccccc] text-base text-center leading-relaxed group-hover:text-[#0a0a0a]">
                    {category.desc}
                  </p>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  )
}