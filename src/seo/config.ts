//src/seo/config.ts
/* --------------------------------------------------------
 * ЯЗЫКИ
 * ------------------------------------------------------ */
export interface SEOLanguageEntry {
  code: "en" | "ru" | "bg";
  hrefLang: "en-US" | "ru-RU" | "bg-BG";
  isDefault?: boolean;
}

export const SEO_LANGUAGES: readonly SEOLanguageEntry[] = [
  { code: "en", hrefLang: "en-US", isDefault: true },
  { code: "ru", hrefLang: "ru-RU" },
  { code: "bg", hrefLang: "bg-BG" }
] as const;

export type SEOLang = (typeof SEO_LANGUAGES)[number]["code"];
export type SEOHrefLang = SEOLanguageEntry["hrefLang"] | "x-default";

/* --------------------------------------------------------
 * БАЗОВАЯ КОНФИГАЦИЯ
 * ------------------------------------------------------ */
export const SEO_BASE = {
  // 🔥 Теперь есть и siteUrl, и domain (оба одинаковые)
  siteUrl: "https://corebitsystems.com",
  domain: "https://corebitsystems.com",

  siteName: "Corebit Systems",
  siteDescription:
    "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",

  defaultTitle: "Corebit Systems",
  defaultDescription:
    "Premium web development & mobile apps. We build digital products your clients actually use.",

  // Брендинг
  logo: "/logo.png",
  ogImage: "/og-corebit.jpg",

  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",

  contacts: {
    email: "info@corebitsystems.com"
  },

  social: {
    x: "https://x.com/corebit",
    instagram: "https://instagram.com/corebitsystems.com",
    facebook: "https://facebook.com/corebitsystems",
    linkedin: "https://linkedin.com/company/corebit-systems"
  },

  robots: {
    index: true,
    follow: true
  },

  // OpenGraph изображения
  ogImages: ["/og-corebit.jpg"]
} as const;

/* --------------------------------------------------------
 * normalizePath — ТОП-уровень edge-чистка
 * ------------------------------------------------------ */
export const normalizePath = (input: string): string => {
  if (typeof input !== "string" || !input.trim()) return "/";

  if (/^(mailto:|tel:|file:)/i.test(input)) return "/";

  if (input.startsWith("./")) input = input.slice(1);
  if (input.startsWith("../")) input = input.replace(/^\.\.\//, "/");

  try {
    if (input.startsWith("http://") || input.startsWith("https://")) {
      const u = new URL(input);
      const path = u.pathname || "/";
      return path === "" ? "/" : path;
    }
  } catch {}

  const collapsed = input.replace(/\/+/g, "/");
  return collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
};

/* --------------------------------------------------------
 * stripLangFromPath — убирает /en /ru /bg
 * ------------------------------------------------------ */
export const stripLangFromPath = (path: string): string => {
  let norm = normalizePath(path);
  let changed = true;

  while (changed) {
    changed = false;

    for (const lang of SEO_LANGUAGES) {
      const prefix = `/${lang.code}`;

      if (norm === prefix) {
        norm = "/";
        changed = true;
      } else if (norm.startsWith(`${prefix}/`)) {
        norm = norm.slice(prefix.length);
        changed = true;
      }
    }
  }

  return normalizePath(norm || "/");
};

/* --------------------------------------------------------
 * Canonical
 * ------------------------------------------------------ */
export const getCanonical = (path: string): string => {
  const norm = normalizePath(path);
  return `${SEO_BASE.domain}${norm === "" ? "/" : norm}`;
};

/* --------------------------------------------------------
 * Alternate Links
 * ------------------------------------------------------ */
export const getAlternateLinks = (path: string) => {
  const basePath = stripLangFromPath(path);

  const links = SEO_LANGUAGES.map((lang) => ({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}/${lang.code}${basePath}`,
    hrefLang: lang.hrefLang as SEOHrefLang
  }));

  // x-default
  links.push({
    rel: "alternate",
    href: `${SEO_BASE.domain}${basePath}`,
    hrefLang: "x-default"
  });

  return links;
};
