"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import Script from "next/script"

export interface Crumb {
  label: string
  href?: string
}

export interface BreadcrumbsProps {
  crumbs?: Crumb[]
  className?: string
}

export default function Breadcrumbs({ crumbs = [], className = "" }: BreadcrumbsProps) {
  if (!crumbs.length) return null

  // JSON-LD
  const jsonLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? `https://corebitsystems.com${c.href}` : undefined,
    })),
  }

  return (
    <>
      <Script
        id="breadcrumbs-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
      />

      {/* NAV */}
      <motion.nav
        aria-label="Breadcrumb"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={`w-full overflow-x-auto scrollbar-none ${className}`}
      >
        <ol
          className="
            flex items-center gap-3 md:gap-4 
            min-w-max py-1
            text-sm text-[#e5e5e5]
          "
        >
          {crumbs.map((item, index) => {
            const isLast = index === crumbs.length - 1

            return (
              <li
                key={index}
                className="flex items-center gap-3 group"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {/* LABEL */}
                {item.href && !isLast ? (
                  <motion.div
                    whileHover={{ scale: 1.04, x: 2 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Link
                      href={item.href}
                      itemProp="item"
                      className="hover:text-[#00E2E2] transition-colors duration-200"
                    >
                      <span itemProp="name">{item.label}</span>
                    </Link>
                  </motion.div>
                ) : (
                  <span className="text-[#00E2E2] font-semibold" itemProp="name">
                    {item.label}
                  </span>
                )}

                <meta itemProp="position" content={String(index + 1)} />

                {/* ANIMATED SEPARATOR */}
                {!isLast && (
                  <motion.span
                    className="
                      relative select-none 
                      w-1.5 h-1.5 rounded-full
                      bg-[#00c2c2]/60
                      shadow-[0_0_8px_#00c2c2]
                    "
                    initial={{ scale: 0.75, opacity: 0.7 }}
                    animate={{
                      scale: [0.75, 1, 0.75],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </li>
            )
          })}
        </ol>
      </motion.nav>
    </>
  )
}
