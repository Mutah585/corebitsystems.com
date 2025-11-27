// src/seo/jsonld/product.ts
import type { JSONLD } from "./types"

export const buildProductJsonLd = (params: {
  name: string
  description: string
  image: string
  brand?: string
  sku?: string
  gtin?: string
  url: string
  price?: string
  currency?: string
}): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: params.name,
  description: params.description,
  image: params.image,
  brand: params.brand,
  sku: params.sku,
  gtin: params.gtin,
  offers: params.price
    ? {
        "@type": "Offer",
        price: params.price,
        priceCurrency: params.currency ?? "EUR",
        url: params.url
      }
    : undefined
})
