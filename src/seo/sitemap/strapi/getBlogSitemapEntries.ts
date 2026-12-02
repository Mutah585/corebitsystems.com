// src/seo/sitemap/strapi/getBlogSitemapEntries.ts
import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { fetchBlogCollection } from "@/lib/strapi/blogData";
import { toStrapiLocale } from "@/lib/strapi/strapiLocale";
import { SEO_BASE } from "@/seo/config";

/**
 * Настройка путей блога (под ваши роуты).
 * Если у вас другие URL — меняешь только тут.
 */
const BLOG_PATHS = {
  post: (slug: string) => `/blog/${slug}`,
  category: (slug: string) => `/blog/category/${slug}`,
  tag: (slug: string) => `/blog/tag/${slug}`,
};

type StrapiItem = {
  documentId: string;
  slug: string;
  updatedAt?: string | null;
};

export type SitemapEntry = {
  canonicalPath: string; // "/blog/hello"
  variants: Partial<Record<Locale, string>>; // lang -> absoluteUrl
  lastmod?: string; // YYYY-MM-DD
};

/* -----------------------------------------
 * Dates
 * --------------------------------------- */

function toYmd(iso?: string | null): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString().split("T")[0];
}

function pickMaxIso(a?: string | null, b?: string | null): string | undefined {
  if (!a) return b ?? undefined;
  if (!b) return a ?? undefined;

  const ta = new Date(a).getTime();
  const tb = new Date(b).getTime();

  if (Number.isNaN(ta)) return b ?? undefined;
  if (Number.isNaN(tb)) return a ?? undefined;

  return ta >= tb ? a : b;
}

/* -----------------------------------------
 * Safe JSON parsing helpers (no any)
 * --------------------------------------- */

type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null;
}

function getProp(obj: JsonObject, key: string): unknown {
  return obj[key];
}

function getString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function getNullableString(value: unknown): string | null | undefined {
  if (value === null) return null;
  return typeof value === "string" ? value : undefined;
}

/**
 * Нормализует один элемент Strapi (поддерживает shape:
 * 1) item = { documentId, slug, updatedAt }
 * 2) item = { attributes: { documentId, slug, updatedAt } }
 */
function parseStrapiItem(raw: unknown): StrapiItem | null {
  if (!isObject(raw)) return null;

  const attrs = getProp(raw, "attributes");
  const source: JsonObject = isObject(attrs) ? attrs : raw;

  const documentId =
    getString(getProp(source, "documentId")) ?? getString(getProp(raw, "documentId"));
  const slug = getString(getProp(source, "slug")) ?? getString(getProp(raw, "slug"));
  const updatedAt =
    getNullableString(getProp(source, "updatedAt")) ??
    getNullableString(getProp(raw, "updatedAt"));

  if (!documentId || !slug) return null;

  return { documentId, slug, updatedAt };
}

/* -----------------------------------------
 * Fetch collections (with pagination)
 * --------------------------------------- */

type Endpoint = "posts" | "categories" | "tags";

async function fetchCollectionPage({ endpoint, lang, page, pageSize }: {
  endpoint: Endpoint;
  lang: Locale;
  page: number;
  pageSize: number;
}): Promise<{ items: StrapiItem[]; pageCount: number }> {
  const params = new URLSearchParams({
    locale: toStrapiLocale(lang),
    "fields[0]": "documentId",
    "fields[1]": "slug",
    "fields[2]": "updatedAt",
    "pagination[page]": String(page),
    "pagination[pageSize]": String(pageSize),
    publicationState: "live",
  });
  const source = process.env.NEXT_PUBLIC_STRAPI_PUBLIC_URL || process.env.STRAPI_PUBLIC_URL || process.env.STRAPI_URL;
  const { data, meta } = await fetchBlogCollection<unknown>(endpoint, params, { cache: "no-store" }, source);
  return {
    items: data.map(parseStrapiItem).filter((item): item is StrapiItem => item !== null),
    pageCount: meta?.pagination?.pageCount ?? 1,
  };
}

async function fetchCollectionAll(endpoint: Endpoint, lang: Locale): Promise<StrapiItem[]> {
  const pageSize = 250; // безопаснее, чем 1000; и не упираемся в лимиты/прокси
  let page = 1;

  const out: StrapiItem[] = [];

  // первая страница — чтобы узнать pageCount
  const first = await fetchCollectionPage({ endpoint, lang, page, pageSize });
  out.push(...first.items);

  const pageCount = first.pageCount || 1;
  if (pageCount <= 1) return out;

  // остальные страницы
  for (page = 2; page <= pageCount; page++) {
    const next = await fetchCollectionPage({ endpoint, lang, page, pageSize });
    out.push(...next.items);
  }

  return out;
}

/* -----------------------------------------
 * Build sitemap entries by documentId
 * --------------------------------------- */

function buildEntriesByDocumentId(params: {
  itemsByLang: Record<Locale, StrapiItem[]>;
  makePath: (slug: string) => string;
}): SitemapEntry[] {
  const { itemsByLang, makePath } = params;

  const byDoc = new Map<
    string,
    {
      variants: Partial<Record<Locale, string>>;
      slugByLang: Partial<Record<Locale, string>>;
      maxUpdatedAt?: string;
      baseSlug?: string; // slug дефолтной локали
    }
  >();

  for (const lang of locales) {
    const items = itemsByLang[lang] ?? [];
    for (const it of items) {
      const path = makePath(it.slug);
      const absoluteUrl = `${SEO_BASE.siteUrl}/${lang}${path}`;

      const acc =
        byDoc.get(it.documentId) ?? {
          variants: {},
          slugByLang: {},
          maxUpdatedAt: undefined,
          baseSlug: undefined,
        };

      acc.variants[lang] = absoluteUrl;
      acc.slugByLang[lang] = it.slug;

      const nextMax = pickMaxIso(acc.maxUpdatedAt, it.updatedAt);
      if (nextMax) acc.maxUpdatedAt = nextMax;

      if (lang === defaultLocale) acc.baseSlug = it.slug;

      byDoc.set(it.documentId, acc);
    }
  }

  const out: SitemapEntry[] = [];
  const usedCanonical = new Set<string>();

  for (const acc of byDoc.values()) {
    const firstLang = Object.keys(acc.variants)[0] as Locale | undefined;

    const locUrl =
      acc.variants[defaultLocale] ?? (firstLang ? acc.variants[firstLang] : undefined);

    if (!locUrl) continue;

    // Вычислим язык из URL: https://site/{lang}/...
    const afterBase = locUrl.startsWith(`${SEO_BASE.siteUrl}/`)
      ? locUrl.slice(`${SEO_BASE.siteUrl}/`.length)
      : locUrl;

    const locLang = (afterBase.slice(0, 2) as Locale) || defaultLocale;

    const canonicalSlug =
      acc.baseSlug || acc.slugByLang[locLang] || locUrl.split("/").pop() || "item";

    const canonicalPath = makePath(canonicalSlug);

    if (usedCanonical.has(canonicalPath)) {
      console.warn(`[sitemap] Duplicate canonicalPath ignored: ${canonicalPath}`);
      continue;
    }
    usedCanonical.add(canonicalPath);

    out.push({
      canonicalPath,
      variants: acc.variants,
      lastmod: toYmd(acc.maxUpdatedAt),
    });
  }

  return out;
}

/* -----------------------------------------
 * Public API
 * --------------------------------------- */

export async function getBlogSitemapEntries(): Promise<SitemapEntry[]> {
  const postsByLang = {} as Record<Locale, StrapiItem[]>;
  const categoriesByLang = {} as Record<Locale, StrapiItem[]>;
  const tagsByLang = {} as Record<Locale, StrapiItem[]>;

  // Можно было бы Promise.all, но тут меньше шанс “прибить” Strapi резким параллелизмом.
  for (const lang of locales) {
    postsByLang[lang] = await fetchCollectionAll("posts", lang);

    // FIX: реальные эндпоинты Strapi у тебя /api/categories и /api/tags (а не post-categories/post-tags)
    categoriesByLang[lang] = await fetchCollectionAll("categories", lang);
    tagsByLang[lang] = await fetchCollectionAll("tags", lang);
  }

  const postEntries = buildEntriesByDocumentId({
    itemsByLang: postsByLang,
    makePath: BLOG_PATHS.post,
  });

  const categoryEntries = buildEntriesByDocumentId({
    itemsByLang: categoriesByLang,
    makePath: BLOG_PATHS.category,
  });

  const tagEntries = buildEntriesByDocumentId({
    itemsByLang: tagsByLang,
    makePath: BLOG_PATHS.tag,
  });

  return [...postEntries, ...categoryEntries, ...tagEntries];
}