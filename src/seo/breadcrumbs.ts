// src/seo/breadcrumbs.ts
import type { Dictionary } from "@/types/i18n";

/** UI-тип крошек */
export interface BreadcrumbUI {
  label: string;
  href?: string;
}

/** JSON-LD-тип */
export interface BreadcrumbJSON {
  name: string;
  url: string;
}

/**
 * Универсальный движок A
 */
export function buildBreadcrumbs(
  locale: string,
  path: string,
  dict: Dictionary
): BreadcrumbUI[] {
  if (!path || path === `/${locale}`) return [];

  const clean = path.split("?")[0].split("#")[0];
  const segments = clean.split("/").filter(Boolean);

  if (segments.length <= 1) return [];

  const crumbs: BreadcrumbUI[] = [];

  /** Безопасный резолвер названий */
  const safe = <T>(value: T | undefined, fallback: string) =>
    value ?? fallback;

  const resolveLabel = (seg: string): string => {
    switch (seg) {
      case "about":
        return safe(dict.about?.title, "About");
      case "contact":
        return safe(dict.contact?.title, "Contact");
      case "projects":
        return safe(dict.projects?.title, "Projects");
      case "services":
        return safe(dict.services?.title, "Services");
      case "cookie-policy":
        return safe(dict.cookiePolicy?.title, "Cookie Policy");
      case "privacy":
        return "Privacy Policy"; // 🔥 Безопасный fallback
      case "terms":
        return safe(dict.terms?.title, "Terms");
      case "sitemap":
        return safe(dict.sitemap?.title, "Sitemap");
      default:
        return seg
          .replace(/-/g, " ")
          .replace(/\b\w/g, (s) => s.toUpperCase());
    }
  };

  let current = "";

  for (let i = 1; i < segments.length; i++) {
    current += `/${segments[i]}`;

    crumbs.push({
      label: resolveLabel(segments[i]),
      href: `/${locale}${current}`,
    });
  }

  return crumbs;
}
