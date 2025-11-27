// src/seo/jsonld/service.ts
import type { JSONLD } from "./types"
import { SEO_BASE } from "../config"

export const buildServiceJsonLd = (params: {
  name: string
  description: string
  url: string
}): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: params.name,
  description: params.description,
  provider: {
    "@type": "Organization",
    name: SEO_BASE.siteName,
    url: SEO_BASE.domain
  },
  url: params.url
})
