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

export default function Breadcrumbs({
  crumbs = [],
  className = "",
}: BreadcrumbsProps) {
  if (!crumbs.length) return null

  const first = crumbs[0]
  const last = crumbs[crumbs.length - 1]
  const isCollapsed = crumbs.length > 2

  // JSON-LD (оставляем ПОЛНЫЙ путь — это важно для SEO)
  const jsonLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? `${SEO_BASE.domain}${c.href}` : undefined,
    })),
  } as const

  return (
    <>
      <Script
        id="breadcrumbs-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLD) }}
      />

      <motion.nav
        aria-label="Breadcrumb"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={`w-full overflow-hidden ${className}`}
      >
        <ol className="flex items-center gap-3 py-1 text-sm text-[#e5e5e5] whitespace-nowrap">

          {/* MOBILE (collapsed) */}
          <li className="flex items-center gap-3 md:hidden">
            {first.href ? (
              <Link
                href={first.href}
                className="hover:text-[#00E2E2] transition-colors"
              >
                {first.label}
              </Link>
            ) : (
              <span>{first.label}</span>
            )}

            {isCollapsed && (
              <>
                <span className="opacity-60">…</span>
                <span className="text-[#00E2E2] font-semibold">
                  {last.label}
                </span>
              </>
            )}
          </li>

          {/* DESKTOP (full) */}
          <li className="hidden md:flex items-center gap-3">
            {crumbs.map((item, index) => {
              const isLast = index === crumbs.length - 1

              return (
                <span key={index} className="flex items-center gap-3">
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="hover:text-[#00E2E2] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#00E2E2] font-semibold">
                      {item.label}
                    </span>
                  )}

                  {!isLast && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00c2c2]/60" />
                  )}
                </span>
              )
            })}
          </li>

        </ol>
      </motion.nav>
    </>
  )
}
