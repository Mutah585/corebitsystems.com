import { SEO_BASE } from "@/seo/config";
import type { Dictionary } from "@/types/i18n";
import { servicesData } from "@/lib/services";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

/* --------------------------------------------------------
 * Тип крошки (UI)
 * ------------------------------------------------------ */
export interface CorebitCrumb {
  label: string;
  href?: string;
}

/* --------------------------------------------------------
 * Хелперы проверки типов
 * ------------------------------------------------------ */
function isServiceSlug(v: string): v is ServiceSlug {
  return v in servicesData;
}

function isServiceItem(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return key in servicesData[slug];
}

/* --------------------------------------------------------
 * AUTO–CRUMB ENGINE V10.1
 * Полностью локализован и знает структуру сайта
 * ------------------------------------------------------ */
export function buildBreadcrumbs(
  locale: string,
  path: string,
  dict: Dictionary
): CorebitCrumb[] {
  const clean = path.split("?")[0].split("#")[0];
  const segments = clean.split("/").filter(Boolean);

  if (segments.length <= 1) return [];

  const lang = segments[0];
  const section = segments[1];

  const crumbs: CorebitCrumb[] = [];

  /* -------------------------------- HOME -------------------------------- */
  crumbs.push({
    label: dict.nav.home,
    href: `/${lang}`,
  });

  /* -------------------------------- SERVICES ----------------------------- */
  if (section === "services") {
    crumbs.push({
      label: dict.nav.services,
      href: `/${lang}/services`,
    });

    const serviceSlug = segments[2];
    if (serviceSlug) {
      let serviceTitle: string;

      if (isServiceSlug(serviceSlug)) {
        // локализованное название
        serviceTitle =
          dict.services.serviceTitles[serviceSlug] ||
          servicesData[serviceSlug].title;
      } else {
        serviceTitle = formatSegment(serviceSlug);
      }

      crumbs.push({
        label: serviceTitle,
        href: `/${lang}/services/${serviceSlug}`,
      });

      /* ITEM уровня услуги */
      const itemSlug = segments[3];
      if (itemSlug && isServiceSlug(serviceSlug)) {
        let itemTitle: string;

        if (isServiceItem(serviceSlug, itemSlug)) {
          itemTitle =
            dict.services.serviceItems[itemSlug] ||
            formatSegment(itemSlug);
        } else {
          itemTitle = formatSegment(itemSlug);
        }

        crumbs.push({
          label: itemTitle,
        });
      }
    }

    return crumbs;
  }

  /* -------------------------------- PROJECTS ----------------------------- */
  if (section === "projects") {
    crumbs.push({
      label: dict.nav.projects,
      href: `/${lang}/projects`,
    });

    const projectSlug = segments[2];
    if (projectSlug) {
      crumbs.push({
        label: formatSegment(projectSlug),
      });
    }

    return crumbs;
  }

  /* -------------------------------- BLOG --------------------------------- */
  if (section === "blog") {
    crumbs.push({
      label: dict.nav.blog,
      href: `/${lang}/blog`,
    });

    const articleSlug = segments[2];
    if (articleSlug) {
      crumbs.push({
        label: formatSegment(articleSlug),
      });
    }

    return crumbs;
  }

  /* ------------------------------ STATIC PAGES --------------------------- */

  const staticPages: Record<string, string> = {
    about: dict.nav.about,
    contact: dict.nav.contact,
    privacy: dict.nav.privacy,
    terms: dict.nav.terms,
    "cookie-policy": dict.nav.cookie,
    sitemap: dict.sitemap.title,
  };

  if (section in staticPages) {
    crumbs.push({
      label: staticPages[section],
      href: `/${lang}/${section}`,
    });
  }

  return crumbs;
}

/* --------------------------------------------------------
 * JSON-LD generator
 * ------------------------------------------------------ */
export function buildBreadcrumbsJsonLd(
  locale: string,
  path: string,
  dict: Dictionary
) {
  const crumbs = buildBreadcrumbs(locale, path, dict);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? `${SEO_BASE.domain}${c.href}` : undefined,
    })),
  };
}

/* --------------------------------------------------------
 * Format "web-development" → "Web Development"
 * ------------------------------------------------------ */
function formatSegment(s: string): string {
  return s
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}
