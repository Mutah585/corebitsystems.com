// src/seo/generateSeo.ts
import type { Metadata } from "next";

import {
  SEO_BASE,
  SEO_LANGUAGES,
  type SEOLang,
  normalizePath,
  getCanonical,
  getAlternateLinks,
} from "./config";

import { buildOgImageURL } from "./og";
import { generateSmartSubtitle, type ToneProfile } from "./subtitle";
import { translateSubtitle } from "./ai/translate";

/* --------------------------------------------------------
 * RobotsConfig
 * ------------------------------------------------------ */
export interface RobotsConfig {
  index?: boolean;
  follow?: boolean;
}

/* --------------------------------------------------------
 * Options
 * ------------------------------------------------------ */
export interface GenerateSeoOptions {
  lang: SEOLang;
  path: string;
  title?: string;
  description?: string;
  robotsOverride?: RobotsConfig;

  /** Явный OG-акцент (иначе определяется автоматически по path) */
  ogAccent?: string;

  /** Тональность для AI-subtitle (если не указать — выводится из типа страницы) */
  tone?: ToneProfile;

  /** Включать ли CTA в subtitle (по умолчанию: false для SEO/OG) */
  includeCtaInSubtitle?: boolean;
}

/* --------------------------------------------------------
 * Validators
 * ------------------------------------------------------ */
const validateLang = (lang: SEOLang) => {
  const valid = SEO_LANGUAGES.map((l) => l.code);
  if (!valid.includes(lang)) {
    throw new Error(`Invalid lang "${lang}", expected: ${valid.join(", ")}`);
  }
};

const validatePath = (v: unknown): v is string => {
  if (typeof v !== "string" || v.trim() === "") {
    throw new Error("Path must be a non-empty string");
  }
  return true;
};

/* --------------------------------------------------------
 * Robots meta
 * ------------------------------------------------------ */
const resolveRobots = (
  override?: RobotsConfig
): Metadata["robots"] | undefined => {
  const base = SEO_BASE.robots ?? { index: true, follow: true };

  const index = override?.index ?? base.index ?? true;
  const follow = override?.follow ?? base.follow ?? true;

  if (index && follow) return undefined;
  return { index, follow };
};

/* --------------------------------------------------------
 * Alternates (hreflang)
 * ------------------------------------------------------ */
const buildAlternates = (path: string): Metadata["alternates"] => {
  const links = getAlternateLinks(path);
  const languages: Record<string, string> = {};

  for (const l of links) {
    if (l.hrefLang) languages[l.hrefLang] = l.href;
  }

  return {
    canonical: getCanonical(path),
    languages,
  };
};

/* --------------------------------------------------------
 * Locale → OG locale
 * ------------------------------------------------------ */
const SEO_LANG_TO_LOCALE: Record<SEOLang, string> = {
  en: "en_US",
  ru: "ru_RU",
  bg: "bg_BG",
};

/* --------------------------------------------------------
 * Определение accentKey по path (OG V6/V7)
 * ------------------------------------------------------ */
const inferOgAccent = (cleanPath: string, explicitAccent?: string): string => {
  if (explicitAccent) return explicitAccent;

  const segments = cleanPath.split("/").filter(Boolean);
  // [ 'en', 'projects', ... ]
  const section = segments[1] ?? "home";

  switch (section) {
    case "":
      return "home";
    case "services":
      return segments.length > 2 ? "serviceDetail" : "services";
    case "projects":
      return segments.length > 2 ? "projectDetail" : "projects";
    case "contact":
      return "contact";
    case "about":
      return "about";
    case "blog":
      return segments.length > 2 ? "article" : "blog";
    case "privacy":
    case "terms":
    case "cookie-policy":
    case "sitemap":
      return "legal";
    default:
      return "default";
  }
};

/* --------------------------------------------------------
 * Вывод тональности по разделу (чтобы не дублировать логику в subtitle.ts)
 * ------------------------------------------------------ */
const inferToneByPath = (cleanPath: string): ToneProfile => {
  const segments = cleanPath.split("/").filter(Boolean);
  const section = segments[1] ?? "";

  switch (section) {
    case "":
      return "techPremium"; // home
    case "services":
      return "techPremium";
    case "projects":
      return "techPremium";
    case "about":
      return "human";
    case "contact":
      return "human";
    case "blog":
      return "minimal";
    case "privacy":
    case "terms":
    case "cookie-policy":
    case "sitemap":
      return "corporate";
    default:
      return "corporate";
  }
};

/* --------------------------------------------------------
 * generateSeo — V7.5 (OG V7 + Subtitle V9)
 * ------------------------------------------------------ */
export const generateSeo = (options: GenerateSeoOptions): Metadata => {
  const {
    lang,
    path,
    title,
    description,
    robotsOverride,
    ogAccent,
    tone,
    includeCtaInSubtitle,
  } = options;

  validateLang(lang);
  validatePath(path);

  const cleanPath = normalizePath(path);
  const canonical = getCanonical(cleanPath);
  const alternates = buildAlternates(cleanPath);

  /* --------------------------------------------------------
   * Title / Description
   * ------------------------------------------------------ */
  const baseTitle = title?.trim() || SEO_BASE.siteName;

  const fullTitle =
    baseTitle === SEO_BASE.siteName
      ? SEO_BASE.siteName
      : `${baseTitle} | ${SEO_BASE.siteName}`;

  const desc =
    description?.trim() ||
    SEO_BASE.siteDescription[lang] ||
    SEO_BASE.siteDescription.en;

  /* --------------------------------------------------------
   * AI Subtitle (локализованный, V9)
   * ------------------------------------------------------ */

  const subtitleTone: ToneProfile = tone ?? inferToneByPath(cleanPath);

  const aiSubtitleRaw = generateSmartSubtitle(baseTitle, desc, {
    lang,
    tone: subtitleTone,
    includeCta: includeCtaInSubtitle ?? false,
  }).slice(0, 100);

  // translateSubtitle безопасен: для ru/bg он фактически no-op, для en — лёгкий словарный твик
  const aiSubtitle = translateSubtitle(lang, aiSubtitleRaw);

  /* --------------------------------------------------------
   * OG V6 / V7 — Accent Engine
   * ------------------------------------------------------ */
  const accentKey = inferOgAccent(cleanPath, ogAccent);

  const ogUrl = buildOgImageURL({
    title: baseTitle,
    subtitle: aiSubtitle,
    lang,
    accentKey,
  });

  const images = [
    {
      url: ogUrl,
      width: 1200,
      height: 630,
      alt: baseTitle,
    },
  ];

  /* --------------------------------------------------------
   * FINAL METADATA
   * ------------------------------------------------------ */
  return {
    metadataBase: new URL(SEO_BASE.domain),

    title: fullTitle,
    description: desc,
    applicationName: SEO_BASE.siteName,

    alternates,
    robots: resolveRobots(robotsOverride),

    icons: {
      icon: SEO_BASE.favicon,
      apple: SEO_BASE.appleTouchIcon,
      shortcut: SEO_BASE.favicon,
    },

    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: SEO_BASE.siteName,
      type: "website",
      locale: SEO_LANG_TO_LOCALE[lang],
      images,
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images,
      creator: "@corebit",
      site: "@corebit",
    },

    other: {
      "corebit:lang": lang,
      "corebit:path": cleanPath,
      "corebit:og_accent": accentKey,
      "corebit:tone": subtitleTone,
    },
  };
};
