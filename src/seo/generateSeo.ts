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
import {
  generateSmartSubtitle,
  detectLang,
  type ToneProfile,
} from "./subtitle";
import { translateSubtitle } from "./ai/translate";

/* --------------------------------------------------------
 * RobotsConfig
 * ------------------------------------------------------ */
export interface RobotsConfig {
  index?: boolean;
  follow?: boolean;
}

/* --------------------------------------------------------
 * GenerateSeoOptions
 * ------------------------------------------------------ */
export interface GenerateSeoOptions {
  lang: SEOLang;
  path: string;

  title?: string;
  description?: string;

  autoDescriptionFromContent?: string;

  robotsOverride?: RobotsConfig;

  ogAccent?: string; // explicit color theme override
  ogTag?: string; // explicit OG route/tag override

  tone?: ToneProfile;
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
 * Robots resolver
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
 * Hreflang builder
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
 * SEO_LANG_TO_LOCALE (OpenGraph locale)
 * ------------------------------------------------------ */
const SEO_LANG_TO_LOCALE: Record<SEOLang, string> = {
  en: "en_US",
  ru: "ru_RU",
  bg: "bg_BG",
};

/* --------------------------------------------------------
 * inferOgAccent — extended for Archive
 * ------------------------------------------------------ */
const inferOgAccent = (cleanPath: string, explicit?: string): string => {
  if (explicit) return explicit;

  const segments = cleanPath.split("/").filter(Boolean);

  // URL: /lang/blog/archive
  if (segments[1] === "blog" && segments[2] === "archive") {
    // /blog/archive/<year>/<month>
    if (segments.length >= 4) return "archiveMonth";

    // /blog/archive/<year>
    if (segments.length >= 3) return "archiveYear";

    return "archive"; // main archive page
  }

  const section = segments[1] || "";

  switch (section) {
    case "":
      return "home";
    case "services":
      return segments.length > 2 ? "serviceDetail" : "services";
    case "projects":
      return segments.length > 2 ? "projectDetail" : "projects";
    case "about":
      return "about";
    case "contact":
      return "contact";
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
 * inferToneByPath
 * ------------------------------------------------------ */
const inferToneByPath = (cleanPath: string): ToneProfile => {
  const segments = cleanPath.split("/").filter(Boolean);

  // Achieve minimal tone for blog & archive
  if (segments[1] === "blog") return "minimal";

  const section = segments[1] ?? "";

  switch (section) {
    case "":
    case "services":
    case "projects":
      return "techPremium";
    case "about":
    case "contact":
      return "human";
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
 * generateSeo — Corebit SEO V8.6+
 * ------------------------------------------------------ */
export const generateSeo = (options: GenerateSeoOptions): Metadata => {
  const {
    lang,
    path,
    title,
    description,
    autoDescriptionFromContent,
    robotsOverride,
    ogAccent,
    ogTag,
    tone,
    includeCtaInSubtitle,
  } = options;

  validateLang(lang);
  validatePath(path);

  const cleanPath = normalizePath(path);
  const canonical = getCanonical(cleanPath);
  const alternates = buildAlternates(cleanPath);

  /* --------------------------------------------------------
   * Title
   * ------------------------------------------------------ */
  const baseTitle = title?.trim() || SEO_BASE.siteName;

  const fullTitle =
    baseTitle === SEO_BASE.siteName
      ? SEO_BASE.siteName
      : `${baseTitle} | ${SEO_BASE.siteName}`;

  /* --------------------------------------------------------
   * Description
   * ------------------------------------------------------ */
  let desc =
    description?.trim() ||
    SEO_BASE.siteDescription[lang] ||
    SEO_BASE.siteDescription.en;

  if (autoDescriptionFromContent) {
    desc = generateSmartSubtitle(
      autoDescriptionFromContent,
      undefined,
      { lang }
    ).slice(0, 160);
  }

  /* --------------------------------------------------------
   * Subtitle Engine V9 (safe)
   * ------------------------------------------------------ */
  const subtitleTone: ToneProfile = tone ?? inferToneByPath(cleanPath);

  const aiSubtitleRaw = generateSmartSubtitle(baseTitle, desc, {
    lang,
    tone: subtitleTone,
    includeCta: includeCtaInSubtitle ?? false,
  }).slice(0, 100);

  const subtitle =
    detectLang(aiSubtitleRaw) === lang
      ? aiSubtitleRaw
      : translateSubtitle(lang, aiSubtitleRaw);

  /* --------------------------------------------------------
   * OG Image (Archive-Aware)
   * ------------------------------------------------------ */
  const accentKey = inferOgAccent(cleanPath, ogAccent);

  const ogUrl = buildOgImageURL({
    title: baseTitle,
    subtitle,
    lang,
    accentKey,
    tag: ogTag ?? undefined,
  });

  const images = [
    {
      url: ogUrl,
      secure_url: ogUrl,
      width: 1200,
      height: 630,
      alt: baseTitle,
    },
  ];

  /* --------------------------------------------------------
   * OG type (article vs website)
   * ------------------------------------------------------ */
  const ogType: "website" | "article" =
    cleanPath.includes("/blog/") &&
    cleanPath.split("/").filter(Boolean).length >= 3
      ? "article"
      : "website";

  /* --------------------------------------------------------
   * Final Metadata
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
      type: ogType,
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
      ...(ogTag ? { "corebit:tag": ogTag } : {}),
    },
  };
};
