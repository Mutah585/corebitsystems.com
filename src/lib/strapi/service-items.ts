import { strapiFetch } from "@/lib/strapi/client";
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";
import type { CmsServiceItem } from "@/types/service-item";

interface StrapiListResponse<T> {
  data: T[];
}

function buildQuery(params: Record<string, string>) {
  const q = new URLSearchParams(params);
  return q.toString();
}

export async function fetchServiceItemFromCms(
  serviceSlug: ServiceSlug,
  itemKey: ServiceItemKey,
  locale: Locale
): Promise<CmsServiceItem | null> {
  const query = buildQuery({
    "filters[slug][$eq]": itemKey,
    "filters[serviceSlug][$eq]": serviceSlug,
    "populate": "deep",
    "locale": locale,
    "publicationState": "live",
  });

  const res = await strapiFetch<StrapiListResponse<CmsServiceItem>>(
    `/service-items?${query}`
  );

  return res.data[0] ?? null;
}
