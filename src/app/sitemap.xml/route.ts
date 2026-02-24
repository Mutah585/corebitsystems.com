// src/app/sitemap.xml/route.ts
import { NextResponse } from "next/server";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { SEO_BASE } from "@/seo/config";

import { buildSitemapTree } from "@/seo/sitemap/buildSitemapTree";
import type { UiLink } from "@/seo/sitemap/types";
import { getBlogSitemapEntries } from "@/seo/sitemap/strapi/getBlogSitemapEntries";

/**
 * Пересборка sitemap раз в час.
 * (Индексаторам достаточно, Strapi не страдает.)
 */
export const revalidate = 3600;

/**
 * lastmod:
 * - Для статики лучше фиксировать дату (через env), чтобы не шуметь в индексе.
 * - Если env не задан — lastmod для статики НЕ проставляем (и это нормально).
 *
 * Env:
 *   SITEMAP_STATIC_LASTMOD=2026-02-18
 */
const staticLastmod = process.env.SITEMAP_STATIC_LASTMOD?.trim() || undefined;

const IS_DEV = process.env.NODE_ENV !== "production";

/* -----------------------------------------
 * Types
 * --------------------------------------- */
type UrlMapRecord = {
  variants: Partial<Record<Locale, string>>;
  lastmod?: string;
};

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

function normalizeYmd(value?: string): string | undefined {
  if (!value) return undefined;
  // ожидаем YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString().split("T")[0];
}

/* -----------------------------------------
 * GET
 * --------------------------------------- */
export async function GET() {
  try {
    const urlMap = new Map<string, UrlMapRecord>();
    const seen = new Set<string>();

    // 1) STATIC PAGES (tree)
    for (const lang of locales) {
      const dict = await getDictionary(lang);
      const tree = buildSitemapTree(dict, lang);
      const flat = flattenTree(tree);

      for (const node of flat) {
        if (!node.url) continue;

        if (!node.url.startsWith(`/${lang}`)) {
          if (IS_DEV) {
            console.warn(`[sitemap] URL does not match locale "${lang}": ${node.url}`);
          }
          continue;
        }

        const canonicalPath = stripLangPrefix(node.url, lang) || "/";
        const absoluteUrl = `${SEO_BASE.siteUrl}${node.url}`;

        const dedupeKey = `${lang}:${canonicalPath}`;
        if (seen.has(dedupeKey)) {
          if (IS_DEV) console.warn(`[sitemap] Duplicate URL ignored: ${absoluteUrl}`);
          continue;
        }
        seen.add(dedupeKey);

        const record: UrlMapRecord = urlMap.get(canonicalPath) ?? { variants: {} };
        record.variants[lang] = absoluteUrl;

        // lastmod для статики — только если явно задано через env
        if (!record.lastmod && staticLastmod) record.lastmod = staticLastmod;

        urlMap.set(canonicalPath, record);
      }
    }

    // 2) BLOG (posts + categories + tags via Strapi documentId)
    const blogEntries = await getBlogSitemapEntries();

    for (const entry of blogEntries) {
      const canonicalPath = entry.canonicalPath || "/";
      const record: UrlMapRecord = urlMap.get(canonicalPath) ?? { variants: {} };

      for (const lang of locales) {
        const v = entry.variants[lang];
        if (v) record.variants[lang] = v;
      }

      // lastmod: приоритет у Strapi (если есть)
      const blogLastmod = normalizeYmd(entry.lastmod);
      if (blogLastmod) record.lastmod = blogLastmod;

      urlMap.set(canonicalPath, record);
    }

    // Контроль лимита sitemap
    if (IS_DEV && urlMap.size > 50_000) {
      console.warn(`[sitemap] URL count ${urlMap.size} exceeds Google limit (50k)`);
    }

    // 3) Стабильный порядок URL (предсказуемые diff/кэш)
    const entries = [...urlMap.entries()].sort(([a], [b]) => a.localeCompare(b));

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries
  .map(([canonicalPath, record]) => {
    const { variants, lastmod } = record;

    const langs = [
      defaultLocale,
      ...locales.filter((l) => l !== defaultLocale),
    ].filter((l) => Boolean(variants[l]));

    if (!langs.length) return "";

    const loc = variants[langs[0]];
    if (!loc) return "";

    const safeLoc = escapeXml(loc);

    const alternates = langs
      .map((l) => {
        const href = variants[l];
        if (!href) return "";
        return `    <xhtml:link rel="alternate" hreflang="${escapeXml(
          l
        )}" href="${escapeXml(href)}" />`;
      })
      .filter(Boolean)
      .join("\n");

    /**
     * x-default:
     * - если есть defaultLocale — укажем её
     * - если это главная "/" — укажем root без языкового префикса
     * - иначе fallback на loc
     */
    const xDefault =
      variants[defaultLocale] ??
      (canonicalPath === "/" ? `${SEO_BASE.siteUrl}/` : loc);

    const lastmodValue = lastmod ?? staticLastmod;

    // Если lastmod нет вообще — лучше не выводить тег (чем выводить мусор).
    const lastmodLine = lastmodValue
      ? `    <lastmod>${escapeXml(lastmodValue)}</lastmod>\n`
      : "";

    return `
  <url>
    <loc>${safeLoc}</loc>
${lastmodLine}${alternates ? `${alternates}\n` : ""}    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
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
        // Cache-Control НЕ задаём вручную — Next/ISR + CDN справятся сами.
      },
    });
  } catch (error) {
    console.error("[sitemap] Failed to generate sitemap:", error);
    // 500 — чтобы поисковик не “принял” пустой sitemap как валидный
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}