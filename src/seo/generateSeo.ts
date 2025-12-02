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
  const validCodes = SEO_LANGUAGES.map((l) => l.code);
  if (!validCodes.includes(lang)) {
    throw new Error(
      `Invalid lang "${lang}". Must be one of: ${validCodes.join(", ")}`
    );
  }
};

const validatePath = (path: unknown): path is string => {
  if (typeof path !== "string" || path.trim() === "") {
    throw new Error("Invalid path: must be a non-empty string");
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
 * Helpers
 * ------------------------------------------------------ */

const resolveImageUrl = (src: string | undefined): string => {
  const fallback = "/og-corebit-default.jpg";

  if (!src) return `${SEO_BASE.domain}${fallback}`;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;

  const safe = normalizePath(src);
  return `${SEO_BASE.domain}${safe}`;
};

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

  // If both true → no need to add meta tag
  if (index && follow) return undefined;

  return { index, follow };
};

/* --------------------------------------------------------
 * Alternates
 * ------------------------------------------------------ */

const buildAlternates = (path: string): Metadata["alternates"] => {
  const links = getAlternateLinks(path);

  const languages: Record<string, string> = {};

  for (const link of links) {
    if (!link.hrefLang) continue;
    languages[link.hrefLang] = link.href;
  }

  return {
    canonical: getCanonical(path),
    languages,
  };
};

/* --------------------------------------------------------
 * OG Locale Map
 * ------------------------------------------------------ */

const SEO_LANG_TO_LOCALE: Record<SEOLang, string> = {
  en: "en_US",
  ru: "ru_RU",
  bg: "bg_BG",
};

/* --------------------------------------------------------
 * generateSeo – FINAL
 * ------------------------------------------------------ */

export const generateSeo = (options: GenerateSeoOptions): Metadata => {
  const { lang, path, title, description, robotsOverride } = options;

  // Validate input
  validateLang(lang);
  validatePath(path);

  // Normalize urls
  const safePath = normalizePath(path);
  const canonical = getCanonical(safePath);
  const alternates = buildAlternates(safePath);

  // Titles
  const baseTitle = title?.trim() || SEO_BASE.siteName;
  const fullTitle =
    baseTitle === SEO_BASE.siteName
      ? SEO_BASE.siteName
      : `${baseTitle} | ${SEO_BASE.siteName}`;

  const desc = description?.trim() || SEO_BASE.siteDescription;

  // Dynamic OG image
const dynamicOg = buildOgImageURL({
  title: baseTitle,
  subtitle: desc,
});

// Next.js expects: { url, width, height }
const images = [
  {
    url: dynamicOg,
    width: 1200,
    height: 630,
    alt: baseTitle,
  },
];

  // Robots
  const robots = resolveRobots(robotsOverride);

  // metadataBase
  const metadataBase = safeCreateURL(SEO_BASE.domain);

  return {
    metadataBase,

    title: fullTitle,
    description: desc,
    applicationName: SEO_BASE.siteName,

    alternates,

    robots,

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
      images: images.map((url) => ({
        url,
        width: 1200,
        height: 630,
        alt: SEO_BASE.siteName,
      })),
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images,
      site: "@corebit",
      creator: "@corebit",
    },

    other: {
      "corebit:lang": lang,
      "corebit:path": safePath,
    },
  };
};
