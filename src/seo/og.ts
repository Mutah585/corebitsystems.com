// src/seo/og.ts
import type { SEOLang } from "./config";

/**
 * Базовый цвет акцента по языку (fallback)
 */
const BASE_ACCENT: Record<SEOLang, string> = {
  en: "#00E2E2", // холодный техно-циан
  ru: "#FFB347", // тёплый премиум-оранж
  bg: "#5CE0A3", // мягкий мятный
};

/**
 * Accent-карты по типу страницы (+ override по языкам)
 * Ключи: home, services, serviceDetail, projects, projectDetail, blog, article, about, contact, legal, error, default
 */
const ACCENT_MAP: Record<string, Partial<Record<SEOLang, string>>> = {
  home: {
    en: "#00E2E2",
    ru: "#6FD6FF",
    bg: "#5CE0A3",
  },
  services: {
    en: "#7C5CFF",
    ru: "#FF8FB7",
    bg: "#5C9DFF",
  },
  serviceDetail: {
    en: "#9B5CFF",
    ru: "#FF7A7A",
    bg: "#5CC7FF",
  },
  projects: {
    en: "#FF6F91",
    ru: "#FFD36F",
    bg: "#FF8F6F",
  },
  projectDetail: {
    en: "#FF6F6F",
    ru: "#FFAF6F",
    bg: "#FF7F9F",
  },
  blog: {
    en: "#5CDBFF",
    ru: "#7C5CFF",
    bg: "#5CE0E0",
  },
  article: {
    en: "#5C9DFF",
    ru: "#C96FFF",
    bg: "#5CFFE0",
  },
  about: {
    en: "#6F8BFF",
    ru: "#8F6FFF",
    bg: "#6FFFC1",
  },
  contact: {
    en: "#00E2A2",
    ru: "#FF9E6F",
    bg: "#5CD1FF",
  },
  legal: {
    en: "#8A8A8A",
    ru: "#B39DDB",
    bg: "#9E9E9E",
  },
  error: {
    en: "#FF5252",
    ru: "#FF7961",
    bg: "#FF6E6E",
  },
  default: {},
};

/**
 * Выбор итогового цвета акцента:
 * 1) по accentKey (если есть карта)
 * 2) по языку из BASE_ACCENT
 */
function resolveAccentColor(lang: SEOLang, accentKey?: string): string {
  const key = accentKey && ACCENT_MAP[accentKey] ? accentKey : "default";
  const specific = ACCENT_MAP[key][lang];

  if (specific) return specific;
  return BASE_ACCENT[lang] ?? "#00E2E2";
}

/**
 * Параметры построения OG-URL
 */
export interface BuildOgImageOptions {
  title: string;
  subtitle: string;
  lang: SEOLang;
  /**
   * Семантический ключ для акцента:
   * "home" | "services" | "serviceDetail" | "projects" | "projectDetail" |
   * "blog" | "article" | "about" | "contact" | "legal" | "error" | "default"
   */
  accentKey?: string;
}

/**
 * OG V7 URL builder — многоязычный, с акцентами.
 *
 * API /api/og получает:
 *  - title
 *  - subtitle
 *  - accent (HEX)
 *  - lang
 *  - tag (accentKey)
 */
export function buildOgImageURL({
  title,
  subtitle,
  lang,
  accentKey,
}: BuildOgImageOptions): string {
  const safeTitle = (title || "Corebit Systems").trim().slice(0, 80);
  const safeSubtitle =
    (subtitle || "Premium web development & mobile apps")
      .trim()
      .slice(0, 160);

  const accent = resolveAccentColor(lang, accentKey);

  const params = new URLSearchParams({
    title: safeTitle,
    subtitle: safeSubtitle,
    accent,
    lang,
    tag: accentKey || "default",
  });

  // относительный путь — Next сам прикрутит metadataBase
  return `/api/og?${params.toString()}`;
}
