// src/lib/breadcrumbs.ts

/**
 * ============================================================
 * Breadcrumbs v1.0 — FROZEN
 * ------------------------------------------------------------
 * - Production-ready
 * - Architecture locked
 * - Any changes require version bump (v1.1+)
 * ============================================================
 */
import type { Dictionary } from "@/types/i18n";
import { servicesData } from "@/lib/services";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

export interface CorebitCrumb {
  label: string;
  href?: string;
}

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */

interface BlogBreadcrumbOptions {
  // Blog
  blogPostTitle?: string;
  blogCategoryTitle?: string;
  blogTagTitle?: string;
  blogTagsTitle?: string;

  // Projects
  projectTitle?: string;

  // Services
  serviceItemTitle?: string;
}

/* --------------------------------------------------------
 * Guards
 * ------------------------------------------------------ */

function isServiceSlug(v: string): v is ServiceSlug {
  return v in servicesData;
}

function isServiceItem(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return key in servicesData[slug];
}

/* --------------------------------------------------------
 * Utils
 * ------------------------------------------------------ */

function formatSegment(s: string): string {
  const decoded = decodeURIComponent(s);

  return decoded
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

/**
 * Normalize SEO item slugs to internal service item keys
 * Example:
 * corporate-site-up-to-5-pages → corporate-site
 */
function normalizeServiceItemSlug(slug: string): string {
  return slug
    .replace(/-up-to-\d+-pages$/, "")
    .replace(/-package$/, "")
    .replace(/-service$/, "");
}

function getMonthLabel(locale: string, month: string): string {
  const monthNum = Number(month);
  if (!Number.isFinite(monthNum) || monthNum < 1 || monthNum > 12) {
    return month;
  }

  const monthNames: Record<string, string[]> = {
    ru: [
      "Январь",
      "Февраль",
      "Март",
      "Апрель",
      "Май",
      "Июнь",
      "Июль",
      "Август",
      "Сентябрь",
      "Октябрь",
      "Ноябрь",
      "Декабрь",
    ],
    bg: [
      "Януари",
      "Февруари",
      "Март",
      "Април",
      "Май",
      "Юни",
      "Юли",
      "Август",
      "Септември",
      "Октомври",
      "Ноември",
      "Декември",
    ],
    en: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  };

  return monthNames[locale]?.[monthNum - 1] ?? month;
}

/* --------------------------------------------------------
 * BLOG BREADCRUMBS (isolated)
 * ------------------------------------------------------ */

function buildBlogCrumbs(
  locale: string,
  lang: string,
  parts: string[],
  dict: Dictionary,
  options?: BlogBreadcrumbOptions
): CorebitCrumb[] {
  const crumbs: CorebitCrumb[] = [
    { label: dict.nav.home, href: `/${lang}` },
    { label: dict.nav.blog, href: `/${lang}/blog` },
  ];

  const second = parts[2];
  const third = parts[3];
  const fourth = parts[4];

  if (!second) return crumbs;

  const archiveLabel = dict.blog.archive || "Archive";
  const allTagsLabel = dict.blog.allTags || "All tags";
  const categoriesLabel = dict.blog.categories || "Categories";

  if (second === "categories" && !third) {
    crumbs.push({
      label: categoriesLabel,
      href: `/${lang}/blog/categories`,
    });
    return crumbs;
  }

  if (second === "category" && third) {
    crumbs.push({
      label: categoriesLabel,
      href: `/${lang}/blog/categories`,
    });

    crumbs.push({
      label: options?.blogCategoryTitle ?? formatSegment(third),
      href: `/${lang}/blog/category/${third}`,
    });

    return crumbs;
  }

  if (second === "tags" && !third) {
    crumbs.push({
      label: options?.blogTagsTitle ?? allTagsLabel,
      href: `/${lang}/blog/tags`,
    });
    return crumbs;
  }

  if (second === "tag" && third) {
    crumbs.push({
      label: allTagsLabel,
      href: `/${lang}/blog/tags`,
    });

    crumbs.push({
      label: options?.blogTagTitle?.trim()
        ? `#${options.blogTagTitle}`
        : `#${formatSegment(third)}`,
      href: `/${lang}/blog/tag/${third}`,
    });

    return crumbs;
  }

  if (second === "archive") {
    crumbs.push({
      label: archiveLabel,
      href: `/${lang}/blog/archive`,
    });

    if (!third) return crumbs;

    crumbs.push({
      label: third,
      href: `/${lang}/blog/archive/${third}`,
    });

    if (fourth) {
      crumbs.push({
        label: getMonthLabel(locale, fourth),
      });
    }

    return crumbs;
  }

  if (options?.blogPostTitle) {
    crumbs.push({ label: options.blogPostTitle });
    return crumbs;
  }

  crumbs.push({ label: formatSegment(second) });
  return crumbs;
}

/* --------------------------------------------------------
 * COREBIT BREADCRUMBS ENGINE — FIXED
 * ------------------------------------------------------ */

export async function buildBreadcrumbs(
  locale: string,
  path: string,
  dict: Dictionary,
  options?: BlogBreadcrumbOptions
): Promise<CorebitCrumb[]> {
  if (!path) return [];

  const clean = path.split("?")[0].split("#")[0];
  const parts = clean.split("/").filter(Boolean);
  if (parts.length <= 1) return [];

  const lang = parts[0];
  const section = parts[1];

  /* ---------------- BLOG ---------------- */
  if (section === "blog") {
    return buildBlogCrumbs(locale, lang, parts, dict, options);
  }

  const crumbs: CorebitCrumb[] = [];

  /* ---------------- HOME ---------------- */
  crumbs.push({
    label: dict.nav.home,
    href: `/${lang}`,
  });

  /* ---------------- PROJECTS ---------------- */
  if (section === "projects") {
    crumbs.push({
      label: dict.nav.projects,
      href: `/${lang}/projects`,
    });

    const projectSlug = parts[2];
    if (projectSlug) {
      crumbs.push({
        label: options?.projectTitle ?? formatSegment(projectSlug),
      });
    }

    return crumbs;
  }

  /* ---------------- SERVICES ---------------- */
  if (section === "services") {
    crumbs.push({
      label: dict.nav.services,
      href: `/${lang}/services`,
    });

    const serviceSlug = parts[2];
    if (serviceSlug) {
      const serviceTitle = isServiceSlug(serviceSlug)
        ? dict.services.serviceTitles[serviceSlug]
        : formatSegment(serviceSlug);

      crumbs.push({
        label: serviceTitle,
        href: `/${lang}/services/${serviceSlug}`,
      });

      const itemSlug = parts[3];
      if (itemSlug && isServiceSlug(serviceSlug)) {
        // Prefer explicit page-level title (CMS / SEO / H1)
        if (options?.serviceItemTitle) {
          crumbs.push({ label: options.serviceItemTitle });
        } else if (isServiceItem(serviceSlug, itemSlug)) {
          // Fallback only if options not provided
          const itemTitle =
            dict.services.serviceItems[itemSlug] ?? formatSegment(itemSlug);
          crumbs.push({ label: itemTitle });
        }
      }
    }

    return crumbs;
  }

  /* ---------------- NAV PAGES ---------------- */
  if (section in dict.nav) {
    crumbs.push({
      label: dict.nav[section as keyof typeof dict.nav],
    });
    return crumbs;
  }

  /* ---------------- GENERIC FALLBACK ---------------- */
  crumbs.push({ label: formatSegment(section) });
  return crumbs;
}
