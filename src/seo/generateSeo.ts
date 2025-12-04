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

import { buildOgImageURL } from "./og";
import { generateSmartSubtitle } from "./subtitle";
import { aiShortSummary } from "./ai/summary";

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

  /**
   * Опциональный сырой текст страницы (hero, intro, section-contents),
   * чтобы AI мог сделать короткое описание, если description не задан.
   */
  autoDescriptionFromContent?: string;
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
  override?: RobotsConfig,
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
 * Dynamic accent per locale (OG)
 * ------------------------------------------------------ */
const OG_ACCENTS: Record<SEOLang, string> = {
  en: "#00E2E2", // холодная бирюза
  ru: "#00D1D1", // чуть теплее
  bg: "#00B5F5", // сине-бирюзовый
};

/* --------------------------------------------------------
 * generateSeo — V5
 * ------------------------------------------------------ */
export const generateSeo = (options: GenerateSeoOptions): Metadata => {
  const {
    lang,
    path,
    title,
    description,
    robotsOverride,
    autoDescriptionFromContent,
  } = options;

  validateLang(lang);
  validatePath(path);

  const cleanPath = normalizePath(path);
  const canonical = getCanonical(cleanPath);
  const alternates = buildAlternates(cleanPath);

  const baseTitle = title?.trim() || SEO_BASE.siteName;
  const fullTitle =
    baseTitle === SEO_BASE.siteName
      ? SEO_BASE.siteName
      : `${baseTitle} | ${SEO_BASE.siteName}`;

  // AI description engine
  let desc = description?.trim();

  if (!desc && autoDescriptionFromContent) {
    desc = aiShortSummary(autoDescriptionFromContent);
  }

  if (!desc) {
    desc = SEO_BASE.siteDescription[lang] ?? SEO_BASE.siteDescription.en;
  }

  /* --------------------------------------------------------
   * AI Subtitle V5 — язык задаётся явно
   * ------------------------------------------------------ */
  const aiSubtitle = generateSmartSubtitle(baseTitle, desc, lang).slice(
    0,
    lang === "ru" || lang === "bg" ? 90 : 80,
  );

  const accent = OG_ACCENTS[lang] ?? "#00E2E2";

  const ogUrl = buildOgImageURL({
    title: baseTitle,
    subtitle: aiSubtitle,
    accent,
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
