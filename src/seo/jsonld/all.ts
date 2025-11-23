// src/seo/jsonld/all.ts
import type { JSONLD, JSONValue } from "./types";
import { buildOrganizationJsonLd } from "./organization";
import { buildWebsiteJsonLd } from "./website";
import { buildBreadcrumbJsonLd } from "./breadcrumb";
import { buildServiceJsonLd } from "./service";
import { buildProductJsonLd } from "./product";
import { buildArticleJsonLd } from "./article";

/* --------------------------------------------------------
 * Типы для опций
 * ------------------------------------------------------ */

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface ServiceJsonLdOptions {
  name: string;
  description: string;
  url: string;
}

export interface ProductJsonLdOptions {
  name: string;
  description: string;
  image: string;
  brand?: string;
  sku?: string;
  gtin?: string;
  url: string;
  price?: string;
  currency?: string;
}

export interface ArticleJsonLdOptions {
  headline: string;
  description: string;
  image: string[];
  datePublished: string;
  dateModified?: string;
  author: { name: string };
  url: string;
}

/* --------------------------------------------------------
 * WebPage options
 * ------------------------------------------------------ */
export interface WebPageJsonLdOptions {
  name: string;
  description: string;
  url: string;
  dateModified: string;
  datePublished?: string;

  /** Тип страницы (ContactPage, AboutPage, CollectionPage, ServicePage и т.п.) */
  "@type"?: string;

  /** Основной язык страницы */
  inLanguage?: string;

  /** Изображение страницы */
  image?: string | string[];

  /** Главное изображение */
  primaryImageOfPage?: JSONValue;

  /** Входит в структуру (например сайт, раздел) */
  isPartOf?: JSONValue;

  /** Описание сущности страницы (обычно Organization или Person) */
  about?: JSONValue;

  /** 
   * Список элементов, входящих в страницу (например для /services или /portfolio)
   * отлично работает с CollectionPage 
   */
  hasPart?: {
    "@type": string; // Service, Product, Article, WebPage и т.д.
    name: string;
    url: string;
  }[];

  /**
   * Основная сущность страницы.
   * Например: Service, Article, FAQPage, OfferCatalog.
   * Используется для detail-страниц услуг и товаров.
   */
  mainEntity?: JSONValue;
}

/* --------------------------------------------------------
 * ErrorPage options
 * ------------------------------------------------------ */
export interface ErrorPageJsonLdOptions {
  name: string;
  description?: string;
}

/* --------------------------------------------------------
 * Specific JSON-LD union
 * ------------------------------------------------------ */
export type SpecificJsonLdConfig =
  | { kind: "service"; data: ServiceJsonLdOptions }
  | { kind: "product"; data: ProductJsonLdOptions }
  | { kind: "article"; data: ArticleJsonLdOptions }
  | { kind: "WebPage"; data: WebPageJsonLdOptions }      // ← FULL WebPage
  | { kind: "errorPage"; data?: ErrorPageJsonLdOptions } // ← ErrorPage
  | { kind: "none" };

export interface BuildAllJsonLdOptions {
  breadcrumbs?: BreadcrumbItem[];
  includeOrganization?: boolean;
  includeWebsite?: boolean;
  specific?: SpecificJsonLdConfig;
}

/* --------------------------------------------------------
 * Вспомогательная дедупликация схем
 * ------------------------------------------------------ */

const buildSchemaKey = (schema: JSONLD): string => {
  const type =
    typeof (schema as { ["@type"]?: unknown })["@type"] === "string"
      ? String((schema as { ["@type"]?: unknown })["@type"])
      : "unknown";

  const url =
    typeof (schema as { url?: unknown }).url === "string"
      ? String((schema as { url?: unknown }).url)
      : "";

  return `${type}::${url}`;
};

/* --------------------------------------------------------
 * Генерация WebPage JSON-LD
 * ------------------------------------------------------ */
const buildWebPageJsonLd = (data: WebPageJsonLdOptions): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: data.name,
  description: data.description ?? "",
  datePublished: data.datePublished,
  dateModified: data.dateModified
});

/* --------------------------------------------------------
 * Генерация ErrorPage JSON-LD
 * ------------------------------------------------------ */
const buildErrorPageJsonLd = (
  data?: ErrorPageJsonLdOptions
): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: data?.name ?? "404 Not Found",
  description: data?.description ?? "Page not found",
});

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
  } = options;

  const result: JSONLD[] = [];

  if (includeOrganization) {
    result.push(buildOrganizationJsonLd());
  }

  if (includeWebsite) {
    result.push(buildWebsiteJsonLd());
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    result.push(buildBreadcrumbJsonLd(breadcrumbs));
  }

  if (specific && specific.kind !== "none") {
    switch (specific.kind) {
      case "service":
        result.push(buildServiceJsonLd(specific.data));
        break;
      case "product":
        result.push(buildProductJsonLd(specific.data));
        break;
      case "article":
        result.push(buildArticleJsonLd(specific.data));
        break;
      case "WebPage":
        result.push(buildWebPageJsonLd(specific.data));
        break;
      case "errorPage":
        result.push(buildErrorPageJsonLd(specific.data));
        break;
    }
  }

  // Дедупликация
  const seen = new Set<string>();
  const deduped: JSONLD[] = [];

  for (const schema of result) {
    const key = buildSchemaKey(schema);
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(schema);
  }

  return deduped;
};
