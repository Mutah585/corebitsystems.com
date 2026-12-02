import "server-only";

import recoveredPosts from "./recovered-posts.json";

type Collection = "posts" | "categories" | "tags";
type Post = (typeof recoveredPosts)[number];
type Pagination = { page: number; pageSize: number; pageCount: number; total: number };
type CollectionResponse<T> = { data: T[]; meta?: { pagination?: Pagination } };

function fromSnapshot(collection: Collection, params: URLSearchParams) {
  const locale = params.get("locale") ?? "en";
  const posts = recoveredPosts.filter((post) => post.locale === locale);

  if (collection !== "posts") {
    const terms = new Map<number, { id: number; slug: string; name: string; documentId: string; posts: Post[] }>();
    for (const post of posts) {
      const postTerms = collection === "tags" ? post.tags : post.category ? [post.category] : [];
      for (const term of postTerms) {
        const entry = terms.get(term.id) ?? { ...term, posts: [] };
        entry.posts.push(post);
        terms.set(term.id, entry);
      }
    }

    return Array.from(terms.values())
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(({ posts: matches, ...term }) => ({
        ...term,
        posts: params.has("populate[posts][count]") ? { count: matches.length } : matches.map(({ id }) => ({ id })),
      }));
  }

  const slug = params.get("filters[slug][$eq]");
  const anySlug = params.get("filters[$or][0][slug][$eq]");
  const id = params.get("filters[id][$eq]");
  const category = params.get("filters[category][slug][$eq]");
  const tag = params.get("filters[tags][slug][$eq]");
  const search = params.get("filters[$or][0][title][$containsi]")?.toLowerCase();
  const from = params.get("filters[publishedAt][$gte]");
  const until = params.get("filters[publishedAt][$lt]");

  return posts
    .filter((post) =>
      (!slug || post.slug === slug) &&
      (!anySlug || recoveredPosts.some((variant) => variant.documentId === post.documentId && variant.slug === anySlug)) &&
      (!id || String(post.id) === id) &&
      (!category || post.category?.slug === category) &&
      (!tag || post.tags.some((term) => term.slug === tag)) &&
      (!search || post.title.toLowerCase().includes(search) || post.excerpt?.toLowerCase().includes(search)) &&
      (!from || post.publishedAt >= from) &&
      (!until || post.publishedAt < until)
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((post) => params.has("populate[localizations]")
      ? { ...post, localizations: recoveredPosts.filter((variant) => variant.documentId === post.documentId && variant.id !== post.id) }
      : post);
}

export async function fetchBlogCollection<T>(
  collection: Collection,
  params: URLSearchParams,
  options: RequestInit = { next: { revalidate: 300 } },
  sourceUrl = process.env.STRAPI_URL,
): Promise<CollectionResponse<T>> {
  if (sourceUrl && process.env.STRAPI_ENABLED !== "false") {
    try {
      const base = sourceUrl.replace(/\/+$/, "").replace(/\/api$/, "");
      const response = await fetch(`${base}/api/${collection}?${params}`, {
        ...options,
        headers: sourceUrl === process.env.STRAPI_URL && process.env.STRAPI_TOKEN
          ? { Authorization: `Bearer ${process.env.STRAPI_TOKEN}` } : undefined,
        signal: AbortSignal.timeout(3500),
      });
      if (response.ok) {
        const result = await response.json();
        if (Array.isArray(result?.data)) return result;
      }
    } catch {
      // Keep published recovery content available when the CMS cannot respond.
    }
  }

  const rows = fromSnapshot(collection, params);
  const page = Math.max(1, Number(params.get("pagination[page]")) || 1);
  const pageSize = Math.max(1, Number(params.get("pagination[pageSize]")) || rows.length);
  const start = (page - 1) * pageSize;
  return {
    data: rows.slice(start, start + pageSize) as T[],
    meta: { pagination: { page, pageSize, pageCount: Math.max(1, Math.ceil(rows.length / pageSize)), total: rows.length } },
  };
}
