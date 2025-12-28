// src/lib/breadcrumbs.ts
import type { Dictionary } from "@/types/i18n";
import { servicesData } from "@/lib/services";
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

export interface CorebitCrumb {
  label: string;
  href?: string;
}

/* --------------------------------------------------------
 * SAFE BLOG DICT (breadcrumbs-level only)
 * ------------------------------------------------------ */
interface SafeBlogDict {
  archive?: string;
  allTags?: string;
  categories?: string;
  [key: string]: unknown;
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
 * COREBIT BREADCRUMBS ENGINE — FIXED & CLEAN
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
    const blogDict = dict.blog as unknown as SafeBlogDict;

    crumbs.push({
      label: dict.nav.blog,
      href: `/${lang}/blog`,
    });

    const second = parts[2];
    const third = parts[3];
    const fourth = parts[4];

    if (!second) return crumbs;

    const archiveLabel = blogDict.archive ?? "Archive";
    const allTagsLabel = blogDict.allTags ?? "All tags";
    const categoriesLabel = blogDict.categories ?? "Categories";

    /* BLOG: CATEGORIES */
    if (second === "categories" && !third) {
      crumbs.push({ label: categoriesLabel });
      return crumbs;
    }

    if (second === "category" && third) {
      crumbs.push({ label: categoriesLabel });
      crumbs.push({ label: third });
      return crumbs;
    }

    /* BLOG: TAGS */
    if (second === "tags" && !third) {
      crumbs.push({ label: allTagsLabel });
      return crumbs;
    }

    if (second === "tag" && third) {
      crumbs.push({ label: allTagsLabel });
      crumbs.push({ label: `#${third}` });
      return crumbs;
    }

    /* BLOG: ARCHIVE */
    if (second === "archive") {
      const year = third;
      const month = fourth;

      crumbs.push({
        label: archiveLabel,
        href: `/${lang}/blog/archive`,
      });

      if (!year) return crumbs;

      crumbs.push({
        label: year,
        href: `/${lang}/blog/archive/${year}`,
      });

      if (month) {
        const monthNum = Number(month);
        const monthNames: Record<string, string[]> = {
          ru: [
            "Январь","Февраль","Март","Апрель","Май","Июнь",
            "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь",
          ],
          bg: [
            "Януари","Февруари","Март","Април","Май","Юни",
            "Юли","Август","Септември","Октомври","Ноември","Декември",
          ],
          en: [
            "January","February","March","April","May","June",
            "July","August","September","October","November","December",
          ],
        };

        crumbs.push({
          label: monthNames[locale]?.[monthNum - 1] ?? month,
        });
      }

      return crumbs;
    }

    /* BLOG: ARTICLE */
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
    } catch {}

    crumbs.push({ label: formatSegment(second) });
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
        const itemTitle =
          dict.services.serviceItems[itemSlug as ServiceItemKey] ??
          formatSegment(itemSlug);

        crumbs.push({ label: itemTitle });
      }
    }

    return crumbs;
  }

  return crumbs;
}
