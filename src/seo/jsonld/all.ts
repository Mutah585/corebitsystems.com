// src/seo/jsonld/all.ts
import type { JSONLD, JSONValue } from "./types";
import { buildOrganizationJsonLd } from "./organization";
import { buildWebsiteJsonLd } from "./website";
import { buildBreadcrumbJsonLd } from "./breadcrumb";
import { buildProductJsonLd } from "./product";
import { buildArticleJsonLd } from "./article";
import { buildFaqJsonLd } from "./faq";
import { 
  buildServiceJsonLd,
  type ServiceAggregateRatingOptions,
  type ServiceReviewOptions
} from "./service";

/* --------------------------------------------------------
 * Breadcrumb
 * ------------------------------------------------------ */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

/* --------------------------------------------------------
 * Service
 * ------------------------------------------------------ */
export interface ServiceJsonLdOptions {
  name: string;
  description: string;
  url: string;
  aggregateRating?: ServiceAggregateRatingOptions;
  reviews?: ServiceReviewOptions[];
}

/* --------------------------------------------------------
 * Product
 * ------------------------------------------------------ */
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

/* --------------------------------------------------------
 * Article
 * ------------------------------------------------------ */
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
 * WebPage / CollectionPage / ContactPage ...
 * ------------------------------------------------------ */
export interface WebPageJsonLdOptions {
  name: string;
  description: string;
  url: string;

  dateModified: string;
  datePublished?: string;

  /** @type расширяет: WebPage, AboutPage, ContactPage, CollectionPage */
  "@type"?: string;

  /** Основной язык страницы */
  inLanguage?: string;

  /** Список доступных языков страницы (V6 upgrade) */
  availableLanguage?: string[];

  /** Основное изображение */
  image?: string | string[];

  primaryImageOfPage?: JSONValue;
  isPartOf?: JSONValue;
  about?: JSONValue;

  /** Для CollectionPage */
  hasPart?: {
    "@type": string;
    name: string;
    url: string;
  }[];

  /** Main entity (Service, Article, FAQPage etc.) */
  mainEntity?: JSONValue;
}

/* --------------------------------------------------------
 * ErrorPage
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
  | { kind: "WebPage"; data: WebPageJsonLdOptions }
  | { kind: "errorPage"; data?: ErrorPageJsonLdOptions }
  | { kind: "none" };

/* --------------------------------------------------------
 * BuildAllJsonLd options
 * ------------------------------------------------------ */
export interface BuildAllJsonLdOptions {
  breadcrumbs?: BreadcrumbItem[];
  includeOrganization?: boolean;
  includeWebsite?: boolean;
  specific?: SpecificJsonLdConfig;
  faq?: {
    question: string;
    answer: string;
  }[];
}

/* --------------------------------------------------------
 * INTERNAL HELPERS
 * ------------------------------------------------------ */

/** Уникальный ключ схемы (для дедупликации) */
const buildSchemaKey = (schema: JSONLD): string => {
  const type =
    typeof schema["@type"] === "string" ? schema["@type"] : "unknown";
  const url = typeof schema["url"] === "string" ? schema["url"] : "";
  return `${type}::${url}`;
};

/** WebPage builder */
const buildWebPageJsonLd = (data: WebPageJsonLdOptions): JSONLD => {
  const base: JSONLD = {
    "@context": "https://schema.org",
    "@type": data["@type"] ?? "WebPage",
    name: data.name,
    description: data.description,
    url: data.url,
    dateModified: data.dateModified,
  };

  if (data.datePublished) base.datePublished = data.datePublished;
  if (data.inLanguage) base.inLanguage = data.inLanguage;
  if (data.availableLanguage) base.availableLanguage = data.availableLanguage;
  if (data.image) base.image = data.image;

  if (data.primaryImageOfPage)
    base.primaryImageOfPage = data.primaryImageOfPage;
  if (data.isPartOf) base.isPartOf = data.isPartOf;
  if (data.about) base.about = data.about;
  if (data.hasPart) base.hasPart = data.hasPart;
  if (data.mainEntity) base.mainEntity = data.mainEntity;

  return base;
};

/** Error Page */
const buildErrorPageJsonLd = (data?: ErrorPageJsonLdOptions): JSONLD => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: data?.name ?? "404 Not Found",
  description: data?.description ?? "Page not found",
});

/* --------------------------------------------------------
 * MAIN: buildAllJsonLd
 * ------------------------------------------------------ */
export const buildAllJsonLd = (
  options: BuildAllJsonLdOptions = {}
): JSONLD[] => {
  const {
    breadcrumbs,
    includeOrganization = true,
    includeWebsite = true,
    specific,
    faq,
  } = options;

  const result: JSONLD[] = [];

  /* ORG + WEBSITE */
  if (includeOrganization) result.push(buildOrganizationJsonLd());
  if (includeWebsite) result.push(buildWebsiteJsonLd());

  /* Breadcrumbs */
  if (breadcrumbs && breadcrumbs.length > 0) {
    result.push(buildBreadcrumbJsonLd(breadcrumbs));
  }

  /* FAQ */
  if (faq && faq.length > 0) {
  const faqSchema = buildFaqJsonLd({ faq });
  if (faqSchema) {
    result.push(faqSchema);
  }
}

  /* PAGE-SPECIFIC */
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

  /* Deduplicate */
  const seen = new Set<string>();
  const out: JSONLD[] = [];

  for (const schema of result) {
    const key = buildSchemaKey(schema);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(schema);
  }

  return out;
};
