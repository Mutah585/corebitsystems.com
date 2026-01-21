// src/seo/jsonld/organization.ts

import type { JSONLD } from "./types";
import { SEO_BASE } from "../config";

/**
 * Organization JSON-LD
 *
 * ВАЖНО:
 * - sameAs содержит ТОЛЬКО реально существующие соцсети
 * - LinkedIn добавляется позже одной строкой в SEO_BASE.social
 * - файл безопасен для production и E-E-A-T
 */
export const buildOrganizationJsonLd = (): JSONLD => {
  const sameAs = Object.values(SEO_BASE.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SEO_BASE.siteName,
    url: SEO_BASE.domain,
    logo: `${SEO_BASE.domain}${SEO_BASE.logo}`,
    sameAs,
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SEO_BASE.contacts.email,
        contactType: "customer support",
      },
    ],
  };
};
