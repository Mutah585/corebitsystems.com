// src/seo/jsonld/website.ts
import type { JSONLD } from "./types"
import { SEO_BASE } from "../config"

export const buildWebsiteJsonLd = (): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: SEO_BASE.domain,
  name: SEO_BASE.siteName
})
