// src/lib/breadcrumbs-blog.ts
import type { Dictionary } from "@/types/i18n";
import type { BlogRoute } from "./blog-routes";
import { assertNever } from "./blog-routes";

export function buildBlogBreadcrumbs(
  route: BlogRoute,
  lang: string,
  dict: Dictionary
) {
  const crumbs = [
    { label: dict.nav.home, href: `/${lang}` },
    { label: dict.nav.blog, href: `/${lang}/blog` },
  ];

  switch (route.kind) {
    case "index":
      return crumbs;

    case "tags":
      return [...crumbs, { label: dict.blog.allTags }];

    case "tag":
      return [
        ...crumbs,
        { label: dict.blog.allTags, href: `/${lang}/blog/tags` },
        { label: `#${route.slug}` },
      ];

    case "categories":
      return [...crumbs, { label: dict.blog.categories }];

    case "category":
      return [
        ...crumbs,
        { label: dict.blog.categories, href: `/${lang}/blog/categories` },
        { label: route.slug },
      ];

    case "archive":
      return [...crumbs, { label: dict.blog.archive }];

    case "archiveYear":
      return [
        ...crumbs,
        { label: dict.blog.archive, href: `/${lang}/blog/archive` },
        { label: route.year },
      ];

    case "archiveMonth":
      return [
        ...crumbs,
        { label: dict.blog.archive, href: `/${lang}/blog/archive` },
        { label: route.year, href: `/${lang}/blog/archive/${route.year}` },
        { label: route.month },
      ];

    case "post":
      return [...crumbs, { label: route.title }];

    default:
      return assertNever(route);
  }
}
