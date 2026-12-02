import "server-only";

import type { Locale } from "@/lib/i18n";
import { fetchBlogCollection } from "./blogData";
import { toStrapiLocale } from "./strapiLocale";

export async function fetchArchiveYears(locale: Locale): Promise<{ year: string; count: number }[]> {
  const params = new URLSearchParams({
    locale: toStrapiLocale(locale),
    "fields[0]": "publishedAt",
    "sort[0]": "publishedAt:desc",
    "pagination[pageSize]": "100",
  });
  const years = new Map<string, number>();
  let pageCount = 1;
  for (let page = 1; page <= pageCount; page++) {
    params.set("pagination[page]", String(page));
    const { data, meta } = await fetchBlogCollection<{ publishedAt?: string }>("posts", params);
    pageCount = meta?.pagination?.pageCount ?? 1;
    for (const { publishedAt } of data) {
      if (!publishedAt) continue;
      const year = publishedAt.slice(0, 4);
      years.set(year, (years.get(year) ?? 0) + 1);
    }
  }
  return Array.from(years, ([year, count]) => ({ year, count }))
    .sort((a, b) => Number(b.year) - Number(a.year));
}
