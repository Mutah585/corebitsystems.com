// src/seo/jsonld/all.ts
import type { JSONLD, JSONValue } from "./types";
import type { SEOLang } from "../config";

import { SEO_LANGUAGES } from "../config";
import { normalizePath } from "../config";

import { buildOrganizationJsonLd } from "./organization";
import { buildWebsiteJsonLd } from "./website";
import { buildBreadcrumbJsonLd } from "./breadcrumb";
import { buildServiceJsonLd } from "./service";
import { buildProductJsonLd } from "./product";
import { buildArticleJsonLd } from "./article";

/* --------------------------------------------------------
 * Breadcrumb types
 * ------------------------------------------------------ */
export interface BreadcrumbItem {
  name: string;
  url: string; // relative path
}

/* --------------------------------------------------------
 * Specific JSON-LD options
 * ------------------------------------------------------ */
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
 * WebPage JSON-LD (full)
 * ------------------------------------------------------ */
export interface WebPageJsonLdOptions {
  name: string;
  description: string;
  url: string;
  dateModified: string;
  datePublished?: string;

  "@type"?: string;
  inLanguage?: string;
  image?: string | string[];
  primaryImageOfPage?: JSONValue;
  isPartOf?: JSONValue;
  about?: JSONValue;

  hasPart?: {
    "@type": string;
    name: string;
    url: string;
  }[];

  mainEntity?: JSONValue;
}

/* --------------------------------------------------------
 * Error page JSON-LD
 * ------------------------------------------------------ */
export interface ErrorPageJsonLdOptions {
  name: string;
  description?: string;
}

/* --------------------------------------------------------
 * Specific union type
 * ------------------------------------------------------ */
export type SpecificJsonLdConfig =
  | { kind: "service"; data: ServiceJsonLdOptions }
  | { kind: "product"; data: ProductJsonLdOptions }
  | { kind: "article"; data: ArticleJsonLdOptions }
  | { kind: "WebPage"; data: WebPageJsonLdOptions }
  | { kind: "errorPage"; data?: ErrorPageJsonLdOptions }
  | { kind: "none" };

export interface BuildAllJsonLdOptions {
  breadcrumbs?: BreadcrumbItem[];
  includeOrganization?: boolean;
  includeWebsite?: boolean;
  specific?: SpecificJsonLdConfig;
}

/* --------------------------------------------------------
 * Auto-breadcrumb generator (ULTRA CLEAN)
 * ------------------------------------------------------ */

const isSeoLang = (v: string): v is SEOLang =>
  SEO_LANGUAGES.some((l) => l.code === v);

export const buildAutoBreadcrumbItems = (path: string): BreadcrumbItem[] => {
  const norm = normalizePath(path);
  const segments = norm.split("/").filter(Boolean);

  const items: BreadcrumbItem[] = [];

  // Always include Home
  items.push({ name: "Home", url: "/" });

  if (segments.length === 0) return items;

  let startIndex = 0;
  const first = segments[0];

  // skip locale in URL
  if (first && isSeoLang(first)) {
    startIndex = 1;
  }

  let acc = "";

  for (let i = startIndex; i < segments.length; i++) {
    const slug = segments[i];
    acc += `/${slug}`;

    const label = slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    items.push({ name: label, url: acc });
  }

  return items;
};

/* --------------------------------------------------------
 * WebPage generator
 * ------------------------------------------------------ */
const buildWebPageJsonLd = (data: WebPageJsonLdOptions): JSONLD => ({
  "@context": "https://schema.org",
  "@type": data["@type"] ?? "WebPage",
  name: data.name,
  description: data.description ?? "",
  url: data.url,
  inLanguage: data.inLanguage,
  image: data.image,
  primaryImageOfPage: data.primaryImageOfPage,
  isPartOf: data.isPartOf,
  about: data.about,
  hasPart: data.hasPart,
  mainEntity: data.mainEntity,
  datePublished: data.datePublished,
  dateModified: data.dateModified,
});

/* --------------------------------------------------------
 * ErrorPage generator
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
 * Key for deduplication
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
 * Main builder
 * ------------------------------------------------------ */
export const buildAllJsonLd = (
  options: BuildAllJsonLdOptions = {}
): JSONLD[] => {
  const {
    breadcrumbs,
    includeOrganization = true,
    includeWebsite = true,
    specific,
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

  // dedupe
  const seen = new Set<string>();
  const deduped: JSONLD[] = [];

  for (const schema of result) {
    const key = buildSchemaKey(schema);
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(schema);
    }
  }

  return deduped;
};
