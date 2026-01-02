// src/seo/jsonld/website.ts
import type { JSONLD } from "./types";
import { SEO_BASE } from "../config";

export const buildWebsiteJsonLd = (): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "WebSite",

  url: SEO_BASE.domain,
  name: SEO_BASE.siteName,

  // --- Multilingual signals
  inLanguage: "en",
  availableLanguage: ["en", "ru", "bg"],

  // --- Brand authority
  publisher: {
    "@type": "Organization",
    name: SEO_BASE.siteName,
    url: SEO_BASE.domain,
    logo: {
      "@type": "ImageObject",
      url: `${SEO_BASE.domain}${SEO_BASE.logo}`,
    },
  },

  // --- Google-recommended enhancement
  potentialAction: {
    "@type": "SearchAction",
    target: `${SEO_BASE.domain}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});
