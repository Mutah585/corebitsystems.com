// src/seo/jsonld/article.ts
import type { JSONLD } from "./types"

export const buildArticleJsonLd = (params: {
  headline: string
  description: string
  image: string[]
  datePublished: string
  dateModified?: string
  author: { name: string }
  url: string
}): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "Article",

  headline: params.headline,
  description: params.description,
  image: params.image,

  datePublished: params.datePublished,
  dateModified: params.dateModified ?? params.datePublished,

  author: {
    "@type": "Person",
    name: params.author.name
  },

  /* -------------------------------------------------------------
   * NEW: publisher (с логотипом Corebit Systems)
   * ----------------------------------------------------------- */
  publisher: {
    "@type": "Organization",
    name: "Corebit Systems",
    logo: {
      "@type": "ImageObject",
      url: "https://corebitsystems.com/logo.png"
    }
  },

  url: params.url
})
