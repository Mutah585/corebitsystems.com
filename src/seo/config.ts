// seo/config.ts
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
 * BASE CONFIG (V8.1)
 * ------------------------------------------------------ */
export const SEO_BASE = {
  /* Host */
  siteUrl: "https://corebitsystems.io",
  domain: "https://corebitsystems.io",

  /* Multi-language Titles */
  defaultTitle: {
    en: "Corebit Systems",
    ru: "Corebit Systems",
    bg: "Corebit Systems",
  },

  /* Multi-language Descriptions */
  siteDescription: {
    en: "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
    ru: "Премиальная веб-разработка и мобильные приложения. Corebit Systems создаёт цифровые продукты, которыми действительно пользуются.",
    bg: "Премиум уеб разработка и мобилни приложения. Corebit Systems създава дигитални продукти, които клиентите ви наистина използват.",
  },

  siteName: "Corebit Systems",

  /* Branding */
  logo: "/logo.png",
  ogImage: "/og-corebit.jpg",

  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",

  /* ----------------------------------------------------
   * Legal / Data Protection
   * ---------------------------------------------------- */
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

  /* Contact */
  contacts: {
    email: "info@corebitsystems.io",
    phone: "+359 88 290 5657",
    address: "Bulgaria, Burgas", // можно обновить при переезде
    country: "BG",
  } as const,

  /* Social */
  social: {
    x: "https://x.com/corebit",
    instagram: "https://instagram.com/corebitsystems",
    facebook: "https://facebook.com/corebitsystems",
    linkedin: "https://linkedin.com/company/corebit-systems",
  },

  robots: { index: true, follow: true },

  /* Default OG Images */
  ogImages: ["/og-corebit.jpg"],

  /* ----------------------------------------------------
   * NEW V8.1 — Dynamic Accent per Locale
   * ---------------------------------------------------- */
  localeAccentMap: {
    en: "#00C2C2",
    ru: "#00B8B8",
    bg: "#00AAAA",
  } as const,

  /* ----------------------------------------------------
   * OG Locales (for OpenGraph)
   * ---------------------------------------------------- */
  hlToOgLocale: {
    en: "en_US",
    ru: "ru_RU",
    bg: "bg_BG",
  } as const,
} as const;

/* --------------------------------------------------------
 * PATH NORMALIZER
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
 * STRIP LANG FROM PATH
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
 * CANONICAL
 * ------------------------------------------------------ */
export const getCanonical = (path: string): string => {
  const norm = normalizePath(path);
  return `${SEO_BASE.domain}${norm === "" ? "/" : norm}`;
};

/* --------------------------------------------------------
 * ALTERNATE LINKS
 * ------------------------------------------------------ */
export const getAlternateLinks = (path: string) => {
  const basePath = stripLangFromPath(path);

  const links = SEO_LANGUAGES.map((lang) => ({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}/${lang.code}${basePath}`,
    hrefLang: lang.hrefLang as SEOHrefLang,
  }));

  links.push({
    rel: "alternate",
    href: `${SEO_BASE.domain}${basePath}`,
    hrefLang: "x-default" as const,
  });

  return links;
};
