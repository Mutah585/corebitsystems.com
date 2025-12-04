// src/seo/config.ts

/* --------------------------------------------------------
 * ЛОКАЛИ (SEO-уровень)
 * ------------------------------------------------------ */
export interface SEOLanguageEntry {
  code: string;                // "en", "ru", "bg", "me"...
  hrefLang: string;            // "en-US", "ru-RU", "bg-BG"...
  isDefault?: boolean;
  localeLabel?: string;        // Человеческое название (нужно для будущего)
}

/* --------------------------------------------------------
 * Настраиваем доступные языки
 * ------------------------------------------------------ */
export const SEO_LANGUAGES: readonly SEOLanguageEntry[] = [
  { code: "en", hrefLang: "en-US", isDefault: true, localeLabel: "English" },
  { code: "ru", hrefLang: "ru-RU", localeLabel: "Русский" },
  { code: "bg", hrefLang: "bg-BG", localeLabel: "Български" },

  // Хоть прямо завтра:
  // { code: "me", hrefLang: "sr-ME", localeLabel: "Crnogorski" },
  // { code: "sr", hrefLang: "sr-RS", localeLabel: "Srpski" },
  // { code: "mk", hrefLang: "mk-MK", localeLabel: "Македонски" },
] as const;

/* Тип: "en" | "ru" | "bg" | любые будущие */
export type SEOLang = (typeof SEO_LANGUAGES)[number]["code"];
export type SEOHrefLang = (typeof SEO_LANGUAGES)[number]["hrefLang"] | "x-default";

/* --------------------------------------------------------
 * БАЗОВЫЕ ДАННЫЕ (многоязычные)
 * ------------------------------------------------------ */
export const SEO_BASE = {
  siteUrl: "https://corebitsystems.com",
  domain: "https://corebitsystems.com",

  siteName: "Corebit Systems",

  // 🔥 Описания на всех языках
  siteDescription: {
    en: "Premium web development & mobile apps. Corebit Systems builds digital products your clients actually use.",
    ru: "Премиальная веб-разработка и мобильные приложения. Corebit Systems создаёт цифровые продукты, которыми пользуются ваши клиенты.",
    bg: "Премиум уеб разработка и мобилни приложения. Corebit Systems създава дигитални продукти, които клиентите ви използват.",
  } as Record<SEOLang, string>,

  defaultTitle: "Corebit Systems",

  defaultDescription: {
    en: "Premium web development & mobile apps. We build digital products your clients actually use.",
    ru: "Премиальная веб-разработка и мобильные приложения. Мы создаём цифровые продукты, которыми пользуются ваши клиенты.",
    bg: "Премиум уеб разработка и мобилни приложения. Ние създаваме дигитални продукти, които клиентите ви използват.",
  } as Record<SEOLang, string>,

  // Для OG и логотипов
  logo: "/logo.png",
  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",

  ogImage: "/og-corebit.jpg",
  ogImages: ["/og-corebit.jpg"],

  contacts: {
    email: "info@corebitsystems.com",
  },

  social: {
    x: "https://x.com/corebit",
    instagram: "https://instagram.com/corebitsystems.com",
    facebook: "https://facebook.com/corebitsystems",
    linkedin: "https://linkedin.com/company/corebit-systems",
  },

  robots: {
    index: true,
    follow: true,
  },
} as const;

/* --------------------------------------------------------
 * normalizePath — чистка путей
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
 * stripLangFromPath — убирает /en, /ru, /bg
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
 * Alternate links
 * ------------------------------------------------------ */
export const getAlternateLinks = (path: string) => {
  const basePath = stripLangFromPath(path);

  const links = SEO_LANGUAGES.map((lang) => ({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}/${lang.code}${basePath}`,
    hrefLang: lang.hrefLang as SEOHrefLang,
  }));

  links.push({
    rel: "alternate" as const,
    href: `${SEO_BASE.domain}${basePath}`,
    hrefLang: "x-default" as const,
  });

  return links;
};
