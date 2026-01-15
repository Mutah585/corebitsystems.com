// src/lib/strapi/service-items.ts
import { strapiFetch } from "@/lib/strapi/client";
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";
import type { CmsServiceItem } from "@/types/service-item";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */

interface StrapiListResponse<T> {
  data: T[];
}

/* --------------------------------------------------------
 * Utils
 * ------------------------------------------------------ */

function buildQuery(params: Record<string, string>) {
  return new URLSearchParams(params).toString();
}

/**
 * CMS optional:
 * отсутствие записи — валидный сценарий
 */
function isNotFoundError(error: unknown): boolean {
  return error instanceof Error && error.message.includes("404");
}

/* --------------------------------------------------------
 * Fetch — Service Item (Layer 3)
 * ------------------------------------------------------ */

export async function fetchServiceItemFromCms(
  serviceSlug: ServiceSlug,
  itemKey: ServiceItemKey,
  locale: Locale
): Promise<CmsServiceItem | null> {
  const query = buildQuery({
    "filters[slug][$eq]": itemKey,
    "filters[serviceSlug][$eq]": serviceSlug,
    locale,
  });

  try {
    const res = await strapiFetch<StrapiListResponse<CmsServiceItem>>(
      `/service-items?${query}`
    );

    const data = res?.data ?? [];

    return data.length > 0 ? data[0] : null;
  } catch (error) {
    if (isNotFoundError(error)) {
      return null;
    }

    // ❗ CMS умер / сеть / 500 — UI должен жить
    return null;
  }
}
