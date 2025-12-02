// src/seo/generateSeo.ts
import type { Metadata } from "next";
import {
  SEO_BASE,
  SEO_LANGUAGES,
  type SEOLang,
  getCanonical,
  getAlternateLinks,
  normalizePath,
} from "./config";

import type { JSONLD } from "./jsonld/types";
import { buildOgImageURL } from "./og";
import { generateSmartSubtitle } from "./subtitle";
import { translateSubtitle } from "./ai/translate"; // ← авто-перевод subtitle

/* --------------------------------------------------------
 * RobotsConfig
 * ------------------------------------------------------ */
export interface RobotsConfig {
  index?: boolean;
  follow?: boolean;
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
 * Options
 * ------------------------------------------------------ */
export interface GenerateSeoOptions {
  lang: SEOLang;
  path: string;
  title?: string;
  description?: string;
  robotsOverride?: RobotsConfig;
  jsonLd?: JSONLD[];
}

/* --------------------------------------------------------
 * Helper
 * ------------------------------------------------------ */
const safeCreateURL = (domain: string): URL => {
  try {
    return new URL(domain);
  } catch {
    return new URL("https://example.com");
  }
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
 * Alternates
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
 * generateSeo — FINAL VERSION WITH AI SUBTITLE + AUTO TRANSLATE
 * ------------------------------------------------------ */
export const generateSeo = (options: GenerateSeoOptions): Metadata => {
  const { lang, path, title, description, robotsOverride } = options;

  validateLang(lang);
  validatePath(path);

  const cleanPath = normalizePath(path);
  const canonical = getCanonical(cleanPath);
  const alternates = buildAlternates(cleanPath);

  // TITLE / DESCRIPTION
  const baseTitle = title?.trim() || SEO_BASE.siteName;
  const fullTitle =
    baseTitle === SEO_BASE.siteName
      ? SEO_BASE.siteName
      : `${baseTitle} | ${SEO_BASE.siteName}`;

  const desc = description?.trim() || SEO_BASE.siteDescription;

  /* --------------------------------------------------------
   * AI Subtitle Engine V2 + Auto Translate
   * ------------------------------------------------------ */

  // Сырой AI-subtitle
  const aiSubtitleRaw = generateSmartSubtitle(baseTitle, desc).slice(0, 100);

  // Перевод под язык страницы (auto-localized)
  const aiSubtitle = translateSubtitle(lang, aiSubtitleRaw);

  // Dynamic OG image
  const ogUrl = buildOgImageURL({
    title: baseTitle,
    subtitle: aiSubtitle,
  });

  const images = [
    {
      url: ogUrl,
      width: 1200,
      height: 630,
      alt: baseTitle,
    },
  ];

  return {
    metadataBase: safeCreateURL(SEO_BASE.domain),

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
    },
  };
};
