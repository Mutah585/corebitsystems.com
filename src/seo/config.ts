// src/seo/config.ts

/* --------------------------------------------------------
 * LANG DEFINITIONS
 * ------------------------------------------------------ */
export interface SEOLanguageEntry {
  code: "en" | "ru" | "bg";
  hrefLang: "en-US" | "ru-RU" | "bg-BG";
  isDefault?: boolean;
}

export const SEO_LANGUAGES: readonly SEOLanguageEntry[] = [
  { code: "en", hrefLang: "en-US", isDefault: true },
  { code: "ru", hrefLang: "ru-RU" },
  { code: "bg", hrefLang: "bg-BG" },
] as const;

export type SEOLang = (typeof SEO_LANGUAGES)[number]["code"];
export type SEOHrefLang = SEOLanguageEntry["hrefLang"] | "x-default";

/* --------------------------------------------------------
 * BASE CONFIG
 * ------------------------------------------------------ */
export const SEO_BASE = {
  siteUrl: "https://corebitsystems.io",
  domain: "https://corebitsystems.io",

  defaultTitle: {
    en: "Corebit Systems",
    ru: "Corebit Systems",
    bg: "Corebit Systems",
  },

  siteDescription: {
    en: "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
    ru: "Премиальная веб-разработка и мобильные приложения. Corebit Systems создаёт цифровые продукты, которыми действительно пользуются.",
    bg: "Премиум уеб разработка и мобилни приложения. Corebit Systems създава дигитални продукти, които клиентите ви наистина използват.",
  },

  siteName: "Corebit Systems",

  logo: "/logo.png",
  ogImage: "/og-corebit.jpg",

  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",

  dataController: {
    legalName: "VIP TRANSFERS LTD",
    country: "BG",
    address: "Bulgaria, Burgas",
    operatingBrand: "Corebit Systems",
  } as const,

  privacyPublishedDate: "2024-01-01",
  cookiePolicyPublishedDate: "2024-01-01",

  dataProtectionAuthority: {
    name: {
      en: "Commission for Personal Data Protection (Bulgaria)",
      ru: "Комиссия по защите персональных данных Болгарии",
      bg: "Комисия за защита на личните данни",
    },
    url: "https://www.cpdp.bg/",
  } as const,

  contacts: {
    email: "info@corebitsystems.io",
    phone: "+359 88 290 5657",
    address: "Bulgaria, Burgas",
    country: "BG",
  } as const,

  social: {
    x: "https://twitter.com/CorebitSystems",
    facebook: "https://www.facebook.com/corebitsystems",
    linkedin: "https://www.linkedin.com/company/corebit-systems/",
  },

  robots: { index: true, follow: true },

  ogImages: ["/og-corebit.jpg"],

  localeAccentMap: {
    en: "#00C2C2",
    ru: "#00B8B8",
    bg: "#00AAAA",
  } as const,

  hlToOgLocale: {
    en: "en_US",
    ru: "ru_RU",
    bg: "bg_BG",
  } as const,
} as const;

/* --------------------------------------------------------
 * HELPERS
 * ------------------------------------------------------ */
const stripQueryAndHash = (input: string): string => {
  return input.split("#")[0].split("?")[0] || "/";
};

const removeTrailingSlash = (path: string): string => {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
};

const ensureLeadingSlash = (path: string): string => {
  if (!path) return "/";
  return path.startsWith("/") ? path : `/${path}`;
};

const collapseSlashes = (path: string): string => {
  return path.replace(/\/{2,}/g, "/");
};

export const isLangRoot = (path: string): path is `/${SEOLang}` => {
  const norm = normalizePath(path);
  return SEO_LANGUAGES.some((lang) => norm === `/${lang.code}`);
};

export const extractLangFromPath = (path: string): SEOLang | null => {
  const norm = normalizePath(path);
  const first = norm.split("/").filter(Boolean)[0];

  if (SEO_LANGUAGES.some((l) => l.code === first)) {
    return first as SEOLang;
  }

  return null;
};

/* --------------------------------------------------------
 * PATH NORMALIZER
 * ------------------------------------------------------ */
export const normalizePath = (input: string): string => {
  if (typeof input !== "string" || !input.trim()) return "/";

  if (/^(mailto:|tel:|file:)/i.test(input)) return "/";

  let value = input.trim();

  if (value.startsWith("./")) value = value.slice(1);
  if (value.startsWith("../")) value = value.replace(/^(\.\.\/)+/, "/");

  try {
    if (value.startsWith("http://") || value.startsWith("https://")) {
      const u = new URL(value);
      value = u.pathname || "/";
    }
  } catch {
    // ignore bad absolute URL and continue with raw string
  }

  value = stripQueryAndHash(value);
  value = ensureLeadingSlash(value);
  value = collapseSlashes(value);
  value = removeTrailingSlash(value);

  return value || "/";
};

/* --------------------------------------------------------
 * STRIP LANG FROM PATH
 * ------------------------------------------------------ */
export const stripLangFromPath = (path: string): string => {
  const norm = normalizePath(path);

  for (const lang of SEO_LANGUAGES) {
    const prefix = `/${lang.code}`;

    if (norm === prefix) return "/";
    if (norm.startsWith(`${prefix}/`)) {
      return normalizePath(norm.slice(prefix.length));
    }
  }

  return norm;
};

/* --------------------------------------------------------
 * BUILD LOCALIZED PATH
 * ------------------------------------------------------ */
export const buildLocalizedPath = (lang: SEOLang, path: string): string => {
  const basePath = stripLangFromPath(path);

  if (basePath === "/") return `/${lang}`;
  return `/${lang}${basePath}`;
};

/* --------------------------------------------------------
 * CANONICAL
 * ------------------------------------------------------ */
export const getCanonical = (path: string): string => {
  const norm = normalizePath(path);
  return `${SEO_BASE.domain}${norm}`;
};

/* --------------------------------------------------------
 * ALTERNATE LINKS
 * ------------------------------------------------------ */
export const getAlternateLinks = (path: string) => {
  const basePath = stripLangFromPath(path);

  const links = SEO_LANGUAGES.map((lang) => ({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}${buildLocalizedPath(lang.code, basePath)}`,
    hrefLang: lang.hrefLang as SEOHrefLang,
  }));

  links.push({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}${basePath === "/" ? "/" : basePath}`,
    hrefLang: "x-default" as const,
  });

  return links;
};