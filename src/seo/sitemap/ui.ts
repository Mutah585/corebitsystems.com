// src/seo/sitemap/ui.ts
import {
  servicesData,
  slugifyItem,
  type ServiceItemKey,
  type ServiceSlug,
} from "@/lib/services";
import type { Dictionary } from "@/types/i18n";
import type { Locale as AppLocale } from "@/lib/i18n";

export interface UiLink {
  name: string;
  url: string;
  children?: UiLink[];
}

/* ----------------------------------------------------
 * Helpers
 * ---------------------------------------------------- */
function getServiceLabel(
  dict: Dictionary,
  key: ServiceItemKey,
  fallback: string
): string {
  return dict.services.serviceItems[key] ?? fallback;
}

function getServiceTitle(
  dict: Dictionary,
  slug: ServiceSlug,
  fallback: string
): string {
  return dict.services.serviceTitles[slug] ?? fallback;
}

/* ----------------------------------------------------
 * UI Sitemap Tree (AUTO, SINGLE SOURCE OF TRUTH)
 * ---------------------------------------------------- */
export function buildSitemapUiTree(
  dict: Dictionary,
  lang: AppLocale
): UiLink[] {
  /* -------- Static pages -------- */
  const staticPages: UiLink[] = [
    { name: dict.sitemap.home, url: `/${lang}` },
    { name: dict.sitemap.about, url: `/${lang}/about` },
    { name: dict.sitemap.contact, url: `/${lang}/contact` },
    { name: dict.sitemap.privacy, url: `/${lang}/privacy` },
    { name: dict.sitemap.terms, url: `/${lang}/terms` },
    { name: dict.sitemap.cookie, url: `/${lang}/cookie-policy` },
    { name: dict.sitemap.sitemap, url: `/${lang}/sitemap` },
  ];

  /* -------- Services -------- */
  const servicesGroup: UiLink = {
    name: dict.sitemap.services,
    url: `/${lang}/services`,
    children: Object.entries(servicesData).map(([slug, service]) => {
      const typedSlug = slug as ServiceSlug;
      const baseUrl = `/${lang}/services/${typedSlug}`;

      return {
        name: getServiceTitle(dict, typedSlug, service.title),
        url: baseUrl,
        children: service.pricing.flatMap((category) =>
          category.items.map((item) => {
            const itemSlug = slugifyItem(item.name);
            const label = getServiceLabel(
              dict,
              item.name as ServiceItemKey,
              item.name
            );

            return {
              name: label,
              url: `${baseUrl}/${itemSlug}`,
            };
          })
        ),
      };
    }),
  };

  /* -------- Projects (placeholder) -------- */
  const projectsGroup: UiLink = {
    name: dict.sitemap.projects,
    url: `/${lang}/projects`,
    children: [],
  };

  /* ------------------------------------------------
   * FINAL TREE
   * ------------------------------------------------ */
  return [
    ...staticPages,
    servicesGroup,
    projectsGroup,
  ];
}
