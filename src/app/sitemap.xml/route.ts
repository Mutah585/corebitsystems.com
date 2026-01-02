// src/app/sitemap.xml/route.ts
import { NextResponse } from "next/server";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { SEO_BASE } from "@/seo/config";

import { buildSitemapTree } from "@/seo/sitemap/buildSitemapTree";
import type { UiLink } from "@/seo/sitemap/types";

const lastmod = new Date().toISOString();
const IS_DEV = process.env.NODE_ENV !== "production";

/* -----------------------------------------
 * Helpers
 * --------------------------------------- */
function flattenTree(nodes: UiLink[]): UiLink[] {
  const out: UiLink[] = [];

  const walk = (items: UiLink[]) => {
    for (const item of items) {
      if (!item.url) continue;

      out.push({ name: item.name, url: item.url });
      if (item.children?.length) walk(item.children);
    }
  };

  walk(nodes);
  return out;
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function stripLangPrefix(url: string, lang: Locale): string {
  if (url === `/${lang}`) return "/";
  return url.startsWith(`/${lang}/`) ? url.slice(lang.length + 1) : url;
}

/* -----------------------------------------
 * GET
 * --------------------------------------- */
export async function GET() {
  /**
   * canonicalPath -> { lang: absoluteUrl }
   */
  const urlMap = new Map<string, Record<string, string>>();
  const seen = new Set<string>();

  for (const lang of locales) {
    const dict = await getDictionary(lang);
    const tree = buildSitemapTree(dict, lang);
    const flat = flattenTree(tree);

    for (const node of flat) {
      // ---- CONTROL: lang mismatch
      if (!node.url.startsWith(`/${lang}`)) {
        if (IS_DEV) {
          console.warn(
            `[sitemap] URL does not match locale "${lang}": ${node.url}`
          );
        }
        continue;
      }

      const canonicalPath = stripLangPrefix(node.url, lang) || "/";
      const absolute = `${SEO_BASE.siteUrl}${node.url}`;

      // ---- CONTROL: duplicate URLs
      const dedupeKey = `${lang}:${canonicalPath}`;
      if (seen.has(dedupeKey)) {
        if (IS_DEV) {
          console.warn(`[sitemap] Duplicate URL ignored: ${absolute}`);
        }
        continue;
      }
      seen.add(dedupeKey);

      const record = urlMap.get(canonicalPath) ?? {};
      record[lang] = absolute;
      urlMap.set(canonicalPath, record);
    }
  }

  // ---- CONTROL: sitemap size
  if (IS_DEV && urlMap.size > 50_000) {
    console.warn(
      `[sitemap] URL count ${urlMap.size} exceeds Google limit (50k)`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${[...urlMap.entries()]
  .map(([canonicalPath, variants]) => {
    // порядок языков: defaultLocale → остальные
    const langs = [
      defaultLocale,
      ...locales.filter((l) => l !== defaultLocale),
    ].filter((l) => Boolean(variants[l]));

    if (!langs.length) return "";

    const loc = variants[langs[0]];
    const xDefault = `${SEO_BASE.siteUrl}${canonicalPath}`;

    const alternates = langs
      .map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(
            l
          )}" href="${escapeXml(variants[l])}" />`
      )
      .join("\n");

    return `
  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
      xDefault
    )}" />
  </url>`;
  })
  .filter(Boolean)
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
