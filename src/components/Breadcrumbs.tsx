"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export interface Crumb {
  label: string
  href?: string
}

export interface BreadcrumbsProps {
  crumbs?: Crumb[]   // 👉 теперь не обязательно
  className?: string
}

export default function Breadcrumbs({ crumbs = [], className = "" }: BreadcrumbsProps) {
  return (
    <motion.nav
      className={`flex items-center gap-3 text-sm text-[#dcdcdc] ${className}`}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      aria-label="Breadcrumb"
    >
      {crumbs.map((item, index) => {
        const isLast = index === crumbs.length - 1

        return (
          <div key={index} className="flex items-center gap-3">
            {/* clickable */}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="transition-colors duration-200 hover:text-[#00C2C2] text-[#dcdcdc]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[#00C2C2] font-medium">
                {item.label}
              </span>
            )}

            {!isLast && <span className="text-[#555] select-none">/</span>}
          </div>
        )
      })}
    </motion.nav>
  )
}
