// src/lib/strapi/projects.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type {
  ProjectPreview,
  ProjectFull,
  ProjectMetric,
} from "@/types/project";

/* ------------------------------------------------------------
 * Env
 * ---------------------------------------------------------- */
const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

/* ------------------------------------------------------------
 * Strapi v5 — REAL SHAPE
 * ---------------------------------------------------------- */
type StrapiProject = {
  id: number;

  title?: string;
  slug?: string;
  excerpt?: string;

  Content?: string;

  featured?: boolean;

  cover?: { url?: string } | null;

  stack?: unknown;
  results?: unknown;

  locale?: string;

  publishedAt?: string;
  updatedAt?: string;
};

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */
function mediaUrl(m?: { url?: string } | null): string | null {
  if (!m?.url) return null;
  return m.url.startsWith("http") ? m.url : `${RAW_STRAPI_URL}${m.url}`;
}

/* ------------------------------------------------------------
 * Type guards (CMS → Domain)
 * ---------------------------------------------------------- */
function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function isProjectMetricArray(v: unknown): v is ProjectMetric[] {
  if (!Array.isArray(v)) return false;

  return v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as Record<string, unknown>).label === "string" &&
      typeof (item as Record<string, unknown>).value === "string"
  );
}

/* ------------------------------------------------------------
 * Adapters (Strapi → UI)
 * ---------------------------------------------------------- */
function mapStrapiProjectToPreview(p: StrapiProject): ProjectPreview {
  return {
    id: p.id,
    title: p.title ?? "",
    slug: p.slug ?? "",
    excerpt: p.excerpt ?? "",
    cover: mediaUrl(p.cover),
    featured: Boolean(p.featured),

    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
  };
}

function mapStrapiProjectToFull(p: StrapiProject): ProjectFull {
  return {
    ...mapStrapiProjectToPreview(p),

    content: p.Content,

    stack: isStringArray(p.stack) ? p.stack : undefined,

    results: isProjectMetricArray(p.results)
      ? p.results
      : undefined,
  };
}

/* ------------------------------------------------------------
 * Fetch: all projects (FAIL-SAFE)
 * ---------------------------------------------------------- */
export async function fetchProjects(
  locale: Locale
): Promise<ProjectPreview[]> {
  const url =
    `${STRAPI_API_URL}/projects` +
    `?locale=${locale}` +
    `&sort[0]=featured:desc&sort[1]=publishedAt:desc` +
    `&populate[cover][fields][0]=url`;

  let res: Response;

  try {
    res = await fetch(url, { next: { revalidate: 300 } });
  } catch {
    // Strapi down / unreachable
    return [];
  }

  if (!res.ok) {
    // no collection / no permissions
    return [];
  }

  const json = await res.json();
  const items = json?.data;

  if (!Array.isArray(items)) {
    return [];
  }

  return items.map(mapStrapiProjectToPreview);
}

/* ------------------------------------------------------------
 * Fetch: project by slug (FAIL-SAFE)
 * ---------------------------------------------------------- */
export async function fetchProjectBySlug(
  slug: string,
  locale: Locale
): Promise<ProjectFull | null> {
  const url =
    `${STRAPI_API_URL}/projects` +
    `?filters[slug][$eq]=${encodeURIComponent(slug)}` +
    `&locale=${locale}` +
    `&populate[cover][fields][0]=url`;

  let res: Response;

  try {
    res = await fetch(url, { next: { revalidate: 300 } });
  } catch {
    return null;
  }

  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  const item: StrapiProject | undefined = json?.data?.[0];

  if (!item) return null;

  return mapStrapiProjectToFull(item);
}
