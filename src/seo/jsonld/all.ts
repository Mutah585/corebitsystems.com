// src/seo/jsonld/all.ts

import type { JSONLD } from "./types"
import { buildOrganizationJsonLd } from "./organization"
import { buildWebsiteJsonLd } from "./website"
import { buildBreadcrumbJsonLd } from "./breadcrumb"
import { buildServiceJsonLd } from "./service"
import { buildProductJsonLd } from "./product"
import { buildArticleJsonLd } from "./article"

/* --------------------------------------------------------
 * Типы для опций
 * ------------------------------------------------------ */

export interface BreadcrumbItem {
  name: string
  url: string
}

export interface ServiceJsonLdOptions {
  name: string
  description: string
  url: string
}

export interface ProductJsonLdOptions {
  name: string
  description: string
  image: string
  brand?: string
  sku?: string
  gtin?: string
  url: string
  price?: string
  currency?: string
}

export interface ArticleJsonLdOptions {
  headline: string
  description: string
  image: string[]
  datePublished: string
  dateModified?: string
  author: { name: string }
  url: string
}

export type SpecificJsonLdConfig =
  | { kind: "service"; data: ServiceJsonLdOptions }
  | { kind: "product"; data: ProductJsonLdOptions }
  | { kind: "article"; data: ArticleJsonLdOptions }
  | { kind: "none" }

export interface BuildAllJsonLdOptions {
  /**
   * Хлебные крошки текущей страницы
   */
  breadcrumbs?: BreadcrumbItem[]

  /**
   * Подключать ли Organization schema (по умолчанию true)
   */
  includeOrganization?: boolean

  /**
   * Подключать ли Website schema (по умолчанию true)
   */
  includeWebsite?: boolean

  /**
   * Специфичная схема для страницы:
   * сервис / продукт / статья / none
   */
  specific?: SpecificJsonLdConfig
}

/* --------------------------------------------------------
 * Вспомогательная дедупликация схем
 * ------------------------------------------------------ */

const buildSchemaKey = (schema: JSONLD): string => {
  const type =
    typeof (schema as { ["@type"]?: unknown })["@type"] === "string"
      ? String((schema as { ["@type"]?: unknown })["@type"])
      : "unknown"

  const url =
    typeof (schema as { url?: unknown }).url === "string"
      ? String((schema as { url?: unknown }).url)
      : ""

  return `${type}::${url}`
}

/* --------------------------------------------------------
 * Основная функция: buildAllJsonLd
 * ------------------------------------------------------ */

export const buildAllJsonLd = (
  options: BuildAllJsonLdOptions = {}
): JSONLD[] => {
  const {
    breadcrumbs,
    includeOrganization = true,
    includeWebsite = true,
    specific
  } = options

  const result: JSONLD[] = []

  if (includeOrganization) {
    result.push(buildOrganizationJsonLd())
  }

  if (includeWebsite) {
    result.push(buildWebsiteJsonLd())
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    result.push(buildBreadcrumbJsonLd(breadcrumbs))
  }

  if (specific && specific.kind !== "none") {
    switch (specific.kind) {
      case "service":
        result.push(buildServiceJsonLd(specific.data))
        break
      case "product":
        result.push(buildProductJsonLd(specific.data))
        break
      case "article":
        result.push(buildArticleJsonLd(specific.data))
        break
    }
  }

  // Дедупликация: одна схема на комбинацию @type + url
  const seen = new Set<string>()
  const deduped: JSONLD[] = []

  for (const schema of result) {
    const key = buildSchemaKey(schema)
    if (seen.has(key)) continue
    seen.add(key)
    deduped.push(schema)
  }

  return deduped
}
