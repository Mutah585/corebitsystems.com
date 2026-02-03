// src/seo/breadcrumbs.ts

import type { BreadcrumbItem } from "@/seo/jsonld/all";

/**
 * Автогенерация хлебных крошек по URL.
 * Пример:
 *   /ru/services/web-development
 *
 * Возвращает:
 * [
 *   { name: "Services", url: "/ru/services" },
 *   { name: "Web Development", url: "/ru/services/web-development" }
 * ]
 *
 * ❗ Не работает на главной странице.
 */
export function buildBreadcrumbsFromPath(path: string): BreadcrumbItem[] {
  if (!path || path === "/") return [];

  // Удаляем query и hash
  const clean = path.split("?")[0].split("#")[0];

  const segments = clean.split("/").filter(Boolean);

  // Пример: ["ru"] → главная → нет хлебных крошек
  if (segments.length <= 1) return [];

  const lang = segments[0];
  const crumbs: BreadcrumbItem[] = [];

  let currentPath = "";

  for (let i = 1; i < segments.length; i++) {
    currentPath += `/${segments[i]}`;

    crumbs.push({
      name: formatSegmentName(segments[i]),
      url: `/${lang}${currentPath}`,
    });
  }

  return crumbs;
}

/**
 * Форматирование сегмента:
 * "web-development" → "Web Development"
 */
function formatSegmentName(segment: string): string {
  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
