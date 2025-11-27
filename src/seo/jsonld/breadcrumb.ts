// src/seo/jsonld/breadcrumb.ts
import type { JSONLD } from "./types"
import { SEO_BASE } from "../config"
import { normalizePath } from "../config"

export interface BreadcrumbItem {
  name: string
  url: string // относительный путь: "/services"
}

export const buildBreadcrumbJsonLd = (
  items: BreadcrumbItem[]
): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => {
    const path = normalizePath(item.url)
    return {
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SEO_BASE.domain}${path}`
    }
  })
})
