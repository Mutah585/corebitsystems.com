// src/app/[lang]/sitemap/page.tsx
import Link from "next/link";
import type { Metadata } from "next";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale as AppLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildSitemapUiTree, type UiLink } from "@/seo/sitemap/ui";
import { getBlogSitemapEntries } from "@/seo/sitemap/strapi/getBlogSitemapEntries";

/* ----------------------------------------------------
 * Types & Resolvers
 * ---------------------------------------------------- */
interface PageProps {
  params: Promise<{ lang: string }>;
}

function getLocale(lang: string): AppLocale {
  return locales.includes(lang as AppLocale)
    ? (lang as AppLocale)
    : defaultLocale;
}

/* ----------------------------------------------------
 * SEO Metadata
 * ---------------------------------------------------- */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const validatedLang = getLocale(lang);
  const dict = await getDictionary(validatedLang);

  return generateSeo({
    lang: validatedLang,
    path: `/${validatedLang}/sitemap`,
    title: dict.sitemap.title,
    description: dict.sitemap.title,
    ogAccent: "sitemap",
  });
}

/* ----------------------------------------------------
 * Helpers (Fixed & Improved)
 * ---------------------------------------------------- */
function toPathname(url: string): string {
  try {
    if (url.startsWith("http")) return new URL(url).pathname;
  } catch {
    /* ignore */
  }
  return url;
}

function titleFromSlug(slug: string): string {
  const itTerms = ["ai", "it", "ui", "ux", "api", "saas", "cio", "cto"];
  return slug
    .split("-")
    .filter(Boolean)
    .map((word, idx) => {
      if (itTerms.includes(word.toLowerCase())) return word.toUpperCase();
      return idx === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
    })
    .join(" ");
}

function slugFromPath(pathname: string): string {
  return pathname.split("/").filter(Boolean).pop() || "";
}

function uniqByUrl(nodes: UiLink[]): UiLink[] {
  const byUrl = new Map<string, UiLink>();
  for (const n of nodes) byUrl.set(n.url, n);
  return Array.from(byUrl.values());
}

function sortByName(nodes: UiLink[]): UiLink[] {
  return [...nodes].sort((a, b) => a.name.localeCompare(b.name));
}

function mergeChildrenByUrl(a: UiLink[] = [], b: UiLink[] = []): UiLink[] {
  const byUrl = new Map<string, UiLink>();

  const put = (node: UiLink) => {
    const existing = byUrl.get(node.url);
    if (!existing) {
      byUrl.set(node.url, node);
      return;
    }

    byUrl.set(node.url, {
      ...existing,
      ...node,
      children: mergeChildrenByUrl(
        existing.children ?? [],
        node.children ?? [],
      ),
    });
  };

  a.forEach(put);
  b.forEach(put);

  // стабильный порядок (чтобы не плясал между билдами)
  return Array.from(byUrl.values()).sort((x, y) => x.url.localeCompare(y.url));
}

function findNodeByUrl(nodes: UiLink[], url: string): UiLink | undefined {
  for (const node of nodes) {
    if (node.url === url) return node;
    if (node.children?.length) {
      const found = findNodeByUrl(node.children, url);
      if (found) return found;
    }
  }
  return undefined;
}

function flattenLinks(tree: UiLink[]): UiLink[] {
  const out: UiLink[] = [];
  const walk = (nodes: UiLink[]) => {
    for (const node of nodes) {
      out.push({ name: node.name, url: node.url });
      if (node.children?.length) walk(node.children);
    }
  };
  walk(tree);
  return out;
}

/* ----------------------------------------------------
 * UI Components
 * ---------------------------------------------------- */
function RenderTree({ nodes, level = 0 }: { nodes: UiLink[]; level?: number }) {
  if (!nodes.length) return null;

  return (
    <ul
      className={
        level === 0
          ? "space-y-6 text-lg"
          : "ml-8 mt-3 space-y-2 text-sm text-gray-400"
      }
    >
      {nodes.map((node) => (
        <li key={node.url} className="group">
          <Link
            href={node.url}
            className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
          >
            <div
              className={`rounded-full transition-transform group-hover:scale-125 ${
                level === 0
                  ? "w-2.5 h-2.5 bg-[#00C2C2]"
                  : "w-1.5 h-1.5 bg-[#00C2C2]/60"
              }`}
            />
            <span>{node.name}</span>
          </Link>

          {node.children && (
            <RenderTree nodes={node.children} level={level + 1} />
          )}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------
 * Blog Subtree Builder (Premium)
 * - Не вываливаем весь блог целиком.
 * - Показываем:
 *   - Blog root
 *   - Latest (N)
 *   - Categories (all)
 *   - Tags (all)
 * ---------------------------------------------------- */
async function buildBlogSubtree(opts: {
  lang: AppLocale;
  dict: Awaited<ReturnType<typeof getDictionary>>;
}): Promise<UiLink | null> {
  const { lang, dict } = opts;
  const entries = await getBlogSitemapEntries();

  const categories: UiLink[] = [];
  const tags: UiLink[] = [];
  const posts: { name: string; url: string; lastmod?: string }[] = [];

  for (const entry of entries) {
    const v = entry.variants?.[lang];
    if (!v) continue;

    const url = toPathname(v);

    if (!url.startsWith(`/${lang}/blog`)) continue;

    const name = titleFromSlug(slugFromPath(url));

    if (url.includes("/blog/category/")) categories.push({ name, url });
    else if (url.includes("/blog/tag/")) tags.push({ name, url });
    else if (url.includes("/blog/") && url !== `/${lang}/blog`) {
      posts.push({ name, url, lastmod: entry.lastmod });
    }
  }

  const blogIndex = `/${lang}/blog`;
  const categoriesIndex = `/${lang}/blog/categories`;
  const tagsIndex = `/${lang}/blog/tags`;

  const uniqCategories = sortByName(uniqByUrl(categories));
  const uniqTags = sortByName(uniqByUrl(tags));

  if (!posts.length && !uniqCategories.length && !uniqTags.length) return null;

  const latestPosts = posts
    .sort((a, b) => (b.lastmod || "").localeCompare(a.lastmod || ""))
    .slice(0, 15)
    .map((p) => ({ name: p.name, url: p.url }));

  return {
    name: dict.nav.blog || "Blog",
    url: blogIndex,
    children: [
      { name: dict.blog.all || "All", url: blogIndex },

      ...(latestPosts.length
        ? [
            {
              name: dict.blog.read || "Latest",
              url: blogIndex,
              children: latestPosts,
            },
          ]
        : []),

      {
        name: dict.blog.categories || "Categories",
        url: categoriesIndex,
        children: uniqCategories.length
          ? uniqCategories
          : [
              {
                name: dict.blog.emptyCategory || "No categories yet",
                url: categoriesIndex,
              },
            ],
      },

      {
        name: dict.blog.allTags || "Tags",
        url: tagsIndex,
        children: uniqTags.length
          ? uniqTags
          : [{ name: dict.blog.emptyTag || "No tags yet", url: tagsIndex }],
      },
    ],
  };
}

/* ----------------------------------------------------
 * Main Page Component
 * ---------------------------------------------------- */
export default async function SitemapPage({ params }: PageProps) {
  const { lang } = await params;
  const validatedLang = getLocale(lang);
  const dict = await getDictionary(validatedLang);

  const uiTree = await buildSitemapUiTree(dict, validatedLang);
  const blogNode = await buildBlogSubtree({ lang: validatedLang, dict });

  const mergedTree = [...uiTree];

  if (blogNode) {
    const existingBlogNode = findNodeByUrl(mergedTree, blogNode.url);
    if (existingBlogNode) {
      existingBlogNode.children = mergeChildrenByUrl(
        existingBlogNode.children ?? [],
        blogNode.children ?? [],
      );
    } else {
      mergedTree.push(blogNode);
    }
  }

  // SEO & JSON-LD
  const sitemapUrl = `${SEO_BASE.siteUrl}/${validatedLang}/sitemap`;

  const jsonBreadcrumbs: BreadcrumbItem[] = [
    { name: dict.nav.home, url: `${SEO_BASE.siteUrl}/${validatedLang}` },
    { name: dict.sitemap.title, url: sitemapUrl },
  ];

  // убираем "today noise"
  const SITEMAP_UI_LAST_UPDATED =
    process.env.SITEMAP_UI_LAST_UPDATED?.trim() ||
    process.env.SITEMAP_STATIC_LASTMOD?.trim() ||
    "2026-02-18";

  const flat = flattenLinks(mergedTree);

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: true,
    breadcrumbs: jsonBreadcrumbs,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.sitemap.title,
        description: dict.sitemap.title, // ✅ FIX: required by WebPageJsonLdOptions
        url: sitemapUrl,
        inLanguage: validatedLang,
        dateModified: SITEMAP_UI_LAST_UPDATED,
        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: flat.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${SEO_BASE.siteUrl}${item.url}`,
            name: item.name,
          })),
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-[#ededed] px-4 sm:px-6 lg:px-8 pt-32 pb-20">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#00C2C2] mb-4">
            {dict.sitemap.title}
          </h1>
          <div className="h-1 w-24 bg-[#00C2C2] mx-auto opacity-50" />
        </header>

        <nav className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-2xl">
          <RenderTree nodes={mergedTree} />
        </nav>

        <footer className="mt-16 text-center space-y-4">
          <p className="text-gray-400 text-sm">
            {dict.sitemap.xml}:{" "}
            <a
              href="/sitemap.xml"
              className="text-[#00C2C2] hover:underline font-mono"
              target="_blank"
              rel="noopener"
            >
              /sitemap.xml
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
