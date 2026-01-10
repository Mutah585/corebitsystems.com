// src/lib/strapi/service-items.ts
import { strapiFetch } from "@/lib/strapi/client";
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";
import type { CmsServiceItem } from "@/types/service-item";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */

interface StrapiListResponse<T> {
  data: T[] | null;
}

/* --------------------------------------------------------
 * Utils
 * ------------------------------------------------------ */

function buildQuery(params: Record<string, string>) {
  const q = new URLSearchParams(params);
  return q.toString();
}

function isNotFoundError(error: unknown): boolean {
  return (
    error instanceof Error &&
    error.message.includes("404")
  );
}

/* --------------------------------------------------------
 * Fetch
 * ------------------------------------------------------ */

export async function fetchServiceItemFromCms(
  serviceSlug: ServiceSlug,
  itemKey: ServiceItemKey,
  locale: Locale
): Promise<CmsServiceItem | null> {
  const query = buildQuery({
    "filters[slug][$eq]": itemKey,
    "filters[serviceSlug][$eq]": serviceSlug,
    populate: "deep",
    locale,
    publicationState: "live",
  });

  try {
    const res = await strapiFetch<StrapiListResponse<CmsServiceItem>>(
      `/service-items?${query}`
    );

    return res.data?.[0] ?? null;
  } catch (error: unknown) {
    // CMS optional: отсутствие записи — валидный сценарий
    if (isNotFoundError(error)) {
      return null;
    }

    throw error;
  }
}
