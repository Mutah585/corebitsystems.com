// src/seo/config.ts

/* --------------------------------------------------------
 * LANG DEFINITIONS
 * ------------------------------------------------------ */
export interface SEOLanguageEntry {
  code: string;
  hrefLang: string;
  ogLocale: string;
  accent: string;
  isDefault: boolean;
}

export const SEO_LANGUAGES = [
  {
    code: "en",
    hrefLang: "en-US",
    ogLocale: "en_US",
    accent: "#00C2C2",
    isDefault: true,
  },
  {
    code: "ru",
    hrefLang: "ru-RU",
    ogLocale: "ru_RU",
    accent: "#00B8B8",
    isDefault: false,
  },
  {
    code: "bg",
    hrefLang: "bg-BG",
    ogLocale: "bg_BG",
    accent: "#00AAAA",
    isDefault: false,
  },
] as const satisfies readonly SEOLanguageEntry[];

export type SEOLang = (typeof SEO_LANGUAGES)[number]["code"];
export type SEOHrefLang =
  | (typeof SEO_LANGUAGES)[number]["hrefLang"]
  | "x-default";

/* --------------------------------------------------------
 * LANGUAGE REGISTRY HELPERS
 * ------------------------------------------------------ */
const DEFAULT_LANGUAGE =
  SEO_LANGUAGES.find((lang) => lang.isDefault) ?? SEO_LANGUAGES[0];

export const DEFAULT_SEO_LANG = DEFAULT_LANGUAGE.code as SEOLang;

export const SEO_LANGUAGE_CODES = SEO_LANGUAGES.map(
  (lang) => lang.code,
) as readonly SEOLang[];

export const SEO_HREFLANG_MAP = Object.fromEntries(
  SEO_LANGUAGES.map((lang) => [lang.code, lang.hrefLang]),
) as Record<SEOLang, (typeof SEO_LANGUAGES)[number]["hrefLang"]>;

export const SEO_OG_LOCALE_MAP = Object.fromEntries(
  SEO_LANGUAGES.map((lang) => [lang.code, lang.ogLocale]),
) as Record<SEOLang, string>;

export const SEO_LOCALE_ACCENT_MAP = Object.fromEntries(
  SEO_LANGUAGES.map((lang) => [lang.code, lang.accent]),
) as Record<SEOLang, string>;

export const isSEOLang = (value: string): value is SEOLang => {
  return SEO_LANGUAGE_CODES.includes(value as SEOLang);
};

export const getHrefLangByCode = (code: string): string | undefined => {
  return SEO_LANGUAGES.find((lang) => lang.code === code)?.hrefLang;
};

export const getOgLocaleByCode = (code: string): string | undefined => {
  return SEO_LANGUAGES.find((lang) => lang.code === code)?.ogLocale;
};

export const getAccentByCode = (code: string): string | undefined => {
  return SEO_LANGUAGES.find((lang) => lang.code === code)?.accent;
};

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
  } satisfies Partial<Record<SEOLang, string>>,

  siteDescription: {
    en: "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
    ru: "Премиальная веб-разработка и мобильные приложения. Corebit Systems создаёт цифровые продукты, которыми действительно пользуются.",
    bg: "Премиум уеб разработка и мобилни приложения. Corebit Systems създава дигитални продукти, които клиентите ви наистина използват.",
  } satisfies Partial<Record<SEOLang, string>>,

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
    } satisfies Partial<Record<SEOLang, string>>,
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
  } as const,

  robots: { index: true, follow: true },

  ogImages: ["/og-corebit.jpg"],

  /**
   * Backward-compatible derived maps
   */
  localeAccentMap: SEO_LOCALE_ACCENT_MAP,
  hlToOgLocale: SEO_OG_LOCALE_MAP,
  defaultLang: DEFAULT_SEO_LANG,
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

/* --------------------------------------------------------
 * PATH HELPERS
 * ------------------------------------------------------ */
export const isLangRoot = (path: string): path is `/${string}` => {
  const norm = normalizePath(path);
  return SEO_LANGUAGES.some((lang) => norm === `/${lang.code}`);
};

export const extractLangFromPath = (path: string): SEOLang | null => {
  const norm = normalizePath(path);
  const first = norm.split("/").filter(Boolean)[0];

  if (first && isSEOLang(first)) {
    return first;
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
    // ignore malformed absolute URL and continue with raw string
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
export const buildLocalizedPath = (lang: string, path: string): string => {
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