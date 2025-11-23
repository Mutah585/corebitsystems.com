// src/components/Breadcrumbs.tsx
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import Script from "next/script"
import { SEO_BASE } from "@/seo/config"
import { safeJsonLdString } from "@/seo/safeJsonLd"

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

  // JSON-LD (идеальный, без дублей)
  const jsonLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.label,
    item: c.href ? `${SEO_BASE.canonicalUrl}${c.href}` : undefined,
  })),
} as const;

  return (
    <>
      {/* JSON-LD */}
      <Script
        id="breadcrumbs-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLD) }}
      />

      {/* NAV – чистый UI, без microdata */}
      <motion.nav
        aria-label="Breadcrumb"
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
              >
                {item.href && !isLast ? (
                  <motion.div
                    whileHover={{ scale: 1.04, x: 2 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Link
                      href={item.href}
                      className="hover:text-[#00E2E2] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ) : (
                  <span className="text-[#00E2E2] font-semibold">
                    {item.label}
                  </span>
                )}

                {/* animated separator */}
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
