// src/seo/jsonld/organization.ts
import type { JSONLD } from "./types"
import { SEO_BASE } from "../config"

export const buildOrganizationJsonLd = (): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SEO_BASE.siteName,
  url: SEO_BASE.domain,
  logo: `${SEO_BASE.domain}${SEO_BASE.logo}`,
  sameAs: Object.values(SEO_BASE.social),
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: SEO_BASE.contacts.email,
      contactType: "customer support"
    }
  ]
})
