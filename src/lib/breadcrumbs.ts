// src/lib/breadcrumbs.ts
import type { Dictionary } from "@/types/i18n";
import { servicesData } from "@/lib/services";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

export interface CorebitCrumb {
  label: string;
  href?: string;
}

function isServiceSlug(v: string): v is ServiceSlug {
  return v in servicesData;
}

function isServiceItem(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return key in servicesData[slug];
}

function formatSegment(s: string): string {
  return s
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

/* --------------------------------------------------------
 * COREBIT AUTO-BREADCRUMB ENGINE V10.4 — SAFE VERSION
 * ------------------------------------------------------ */
export async function buildBreadcrumbs(
  locale: string,
  path: string,
  dict: Dictionary
): Promise<CorebitCrumb[]> {
  if (!path) return [];

  const clean = path.split("?")[0].split("#")[0];
  const parts = clean.split("/").filter(Boolean);

  if (parts.length <= 1) return [];

  const lang = parts[0];
  const section = parts[1];

  const crumbs: CorebitCrumb[] = [];

  /* ---------------- HOME ---------------- */
  crumbs.push({
    label: dict.nav.home,
    href: `/${lang}`,
  });

  /* ---------------- BLOG ---------------- */
  if (section === "blog") {
    crumbs.push({
      label: dict.blog.title,
      href: `/${lang}/blog`,
    });

    const second = parts[2];
    const third = parts[3];

    if (!second) return crumbs;

    const categoriesLabel =
      locale === "ru" || locale === "bg" ? "Категории" : "Categories";

    /* /blog/categories */
    if (second === "categories" && !third) {
      crumbs.push({
        label: categoriesLabel,
        href: `/${lang}/blog/categories`,
      });
      return crumbs;
    }

    /* /blog/category/<CATEGORY> */
    if (second === "category" && third) {
      crumbs.push({
        label: categoriesLabel,
        href: `/${lang}/blog/categories`,
      });

      crumbs.push({ label: third });
      return crumbs;
    }

    /* /blog/tags */
    if (second === "tags" && !third) {
      crumbs.push({
        label: dict.blog.allTags,
        href: `/${lang}/blog/tags`,
      });
      return crumbs;
    }

    /* /blog/tag/<TAG> */
    if (second === "tag" && third) {
      crumbs.push({
        label: dict.blog.allTags,
        href: `/${lang}/blog/tags`,
      });

      crumbs.push({
        label: `#${third}`,
      });

      return crumbs;
    }

    /* ---- ARTICLE SLUG ---- */
    try {
      const { getAllPostsPreview } = await import("@/lib/blog/mockPosts");
      const posts = getAllPostsPreview();

      const post = posts.find((p) => p.slug === second);

      if (post) {
        const localized =
          post.localeData?.[locale as keyof typeof post.localeData]?.title ??
          post.localeData?.en?.title ??
          formatSegment(second);

        crumbs.push({ label: localized });
        return crumbs;
      }
    } catch (_) {
      // ignore, fallback below
    }

    /* fallback unknown slug */
    crumbs.push({
      label: formatSegment(second),
    });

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
      let serviceTitle = formatSegment(serviceSlug);

      if (isServiceSlug(serviceSlug)) {
        serviceTitle =
          dict.services.serviceTitles[serviceSlug] ??
          servicesData[serviceSlug].title;
      }

      crumbs.push({
        label: serviceTitle,
        href: `/${lang}/services/${serviceSlug}`,
      });

      const itemSlug = parts[3];
      if (itemSlug && isServiceSlug(serviceSlug)) {
        let itemTitle = formatSegment(itemSlug);

        if (isServiceItem(serviceSlug, itemSlug)) {
          itemTitle =
            dict.services.serviceItems[itemSlug] ?? formatSegment(itemSlug);
        }

        crumbs.push({ label: itemTitle });
      }
    }

    return crumbs;
  }

  /* ---------------- PROJECTS ---------------- */
  if (section === "projects") {
    crumbs.push({
      label: dict.nav.projects,
      href: `/${lang}/projects`,
    });

    const projectSlug = parts[2];
    if (projectSlug) {
      crumbs.push({
        label: formatSegment(projectSlug),
      });
    }

    return crumbs;
  }

  /* ---------------- STATIC PAGES ---------------- */
  const staticPages: Record<string, string> = {
    about: dict.nav.about,
    contact: dict.nav.contact,
    sitemap: dict.sitemap.title,
    privacy: dict.nav.privacy ?? "Privacy Policy",
    terms: dict.nav.terms ?? "Terms",
    "cookie-policy": dict.nav.cookie ?? "Cookies",
  };

  if (section in staticPages) {
    crumbs.push({
      label: staticPages[section],
      href: `/${lang}/${section}`,
    });
  }

  return crumbs; // ALWAYS RETURN ARRAY
}
