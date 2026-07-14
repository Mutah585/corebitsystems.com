// src/app/sitemap-0.xml/route.ts
import { NextResponse } from "next/server";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { SEO_BASE, SEO_LANGUAGES } from "@/seo/config";

import { buildSitemapTree } from "@/seo/sitemap/buildSitemapTree";
import type { UiLink } from "@/seo/sitemap/types";
import { getBlogSitemapEntries } from "@/seo/sitemap/strapi/getBlogSitemapEntries";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

const staticLastmod = process.env.SITEMAP_STATIC_LASTMOD?.trim() || undefined;
const IS_DEV = process.env.NODE_ENV !== "production";

type UrlMapRecord = {
  variants: Partial<Record<Locale, string>>;
  lastmod?: string;
};

const HREFLANG_MAP: Partial<Record<string, string>> = Object.fromEntries(
  SEO_LANGUAGES.map((lang) => [lang.code, lang.hrefLang]),
);

function flattenTree(nodes: UiLink[]): UiLink[] {
  const out: UiLink[] = [];

  const walk = (items: UiLink[]) => {
    for (const item of items) {
      if (!item.url) continue;
      out.push({ name: item.name, url: item.url });

      if (item.children?.length) {
        walk(item.children);
      }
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

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    return undefined;
  }

  return d.toISOString().split("T")[0];
}

function getOrderedLocales(variants: Partial<Record<Locale, string>>): Locale[] {
  return [defaultLocale, ...locales.filter((l) => l !== defaultLocale)].filter(
    (l): l is Locale => Boolean(variants[l]),
  );
}

function getPrimaryLoc(
  variants: Partial<Record<Locale, string>>,
  orderedLocales: Locale[],
): string | undefined {
  return variants[defaultLocale] ?? variants[orderedLocales[0]];
}

function getHrefLang(locale: Locale): string {
  return HREFLANG_MAP[locale] ?? locale;
}

export async function GET() {
  try {
    const urlMap = new Map<string, UrlMapRecord>();
    const seen = new Set<string>();

    /* -------------------------------------
     * 1) STATIC PAGES (tree)
     * ----------------------------------- */
    for (const lang of locales) {
      const dict = await getDictionary(lang);
      const tree = buildSitemapTree(dict, lang);
      const flat = flattenTree(tree);

      for (const node of flat) {
        if (!node.url) continue;

        if (!node.url.startsWith(`/${lang}`)) {
          if (IS_DEV) {
            console.warn(
              `[sitemap] URL does not match locale "${lang}": ${node.url}`,
            );
          }
          continue;
        }

        const canonicalPath = stripLangPrefix(node.url, lang) || "/";
        const absoluteUrl = `${SEO_BASE.siteUrl}${node.url}`;

        const dedupeKey = `${lang}:${canonicalPath}`;
        if (seen.has(dedupeKey)) {
          if (IS_DEV) {
            console.warn(`[sitemap] Duplicate URL ignored: ${absoluteUrl}`);
          }
          continue;
        }

        seen.add(dedupeKey);

        const record: UrlMapRecord =
          urlMap.get(canonicalPath) ?? { variants: {} };

        record.variants[lang] = absoluteUrl;

        if (!record.lastmod && staticLastmod) {
          record.lastmod = staticLastmod;
        }

        urlMap.set(canonicalPath, record);
      }
    }

    /* -------------------------------------
     * 2) BLOG (posts + categories + tags via Strapi)
     * ----------------------------------- */
    const blogEntries = await getBlogSitemapEntries();

    for (const entry of blogEntries) {
      const canonicalPath = entry.canonicalPath || "/";
      const record: UrlMapRecord =
        urlMap.get(canonicalPath) ?? { variants: {} };

      for (const lang of locales) {
        const variantUrl = entry.variants[lang];
        if (variantUrl) {
          record.variants[lang] = variantUrl;
        }
      }

      const blogLastmod = normalizeYmd(entry.lastmod);
      if (blogLastmod) {
        record.lastmod = blogLastmod;
      }

      urlMap.set(canonicalPath, record);
    }

    const entries = [...urlMap.entries()].sort(([a], [b]) =>
      a.localeCompare(b),
    );

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries
  .map(([canonicalPath, record]) => {
    const { variants, lastmod } = record;

    const orderedLocales = getOrderedLocales(variants);
    if (!orderedLocales.length) return "";

    const loc = getPrimaryLoc(variants, orderedLocales);
    if (!loc) return "";

    const safeLoc = escapeXml(loc);

    const alternates = orderedLocales
      .map((locale) => {
        const href = variants[locale];
        if (!href) return "";

        return `    <xhtml:link rel="alternate" hreflang="${escapeXml(
          getHrefLang(locale),
        )}" href="${escapeXml(href)}" />`;
      })
      .filter(Boolean)
      .join("\n");

    const xDefault =
      canonicalPath === "/"
        ? `${SEO_BASE.siteUrl}/`
        : (variants[defaultLocale] ?? loc);

    const lastmodValue = lastmod ?? staticLastmod;
    const lastmodLine = lastmodValue
      ? `    <lastmod>${escapeXml(lastmodValue)}</lastmod>\n`
      : "";

    return `
  <url>
    <loc>${safeLoc}</loc>
${lastmodLine}${alternates ? `${alternates}\n` : ""}    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
      xDefault,
    )}" />
  </url>`;
  })
  .filter(Boolean)
  .join("\n")}
</urlset>`;

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("[sitemap-0] Failed to generate sitemap:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
