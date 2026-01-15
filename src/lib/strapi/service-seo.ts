// src/lib/strapi/service-seo.ts
import { strapiFetch } from "./client";
import { adaptServiceSeo } from "@/lib/adapters/serviceSeo";
import type { ServiceSeo } from "@/lib/adapters/serviceSeo";
import type { StrapiServiceSeo } from "@/lib/strapi/types/service-seo";

/**
 * Strapi collection response shape
 */
interface StrapiCollectionResponse<T> {
  data: T[];
}

/**
 * Fetch service SEO override from Strapi (CMS optional layer)
 */
export async function fetchServiceSeoBySlug(
  slug: string,
  locale: string
): Promise<ServiceSeo | null> {
  const params = new URLSearchParams({
    "filters[slug][$eq]": slug,
    locale,
  });

  try {
    const res = await strapiFetch<StrapiCollectionResponse<StrapiServiceSeo>>(
      `/service-seos?${params.toString()}`
    );

    const item = res?.data?.[0];
    if (!item || !item.attributes) return null;

    return adaptServiceSeo(item);
  } catch {
    // CMS optional: любая ошибка = fallback на словари
    return null;
  }
}
