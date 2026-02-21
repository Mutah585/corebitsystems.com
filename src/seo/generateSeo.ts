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

  ogAccent?: string;
  ogTag?: string;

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
  override?: RobotsConfig,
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
 * SEO_LANG_TO_LOCALE
 * ------------------------------------------------------ */
const SEO_LANG_TO_LOCALE: Record<SEOLang, string> = {
  en: "en_US",
  ru: "ru_RU",
  bg: "bg_BG",
};

/* --------------------------------------------------------
 * absoluteOgUrl
 * ------------------------------------------------------ */
const absoluteOgUrl = (url: string): string => {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SEO_BASE.domain}${url}`;
};

/* --------------------------------------------------------
 * inferOgAccent (archive-aware)
 * ------------------------------------------------------ */
const inferOgAccent = (cleanPath: string, explicit?: string): string => {
  if (explicit) return explicit;

  const segments = cleanPath.split("/").filter(Boolean);

  if (segments[1] === "blog" && segments[2] === "archive") {
    if (segments.length >= 4) return "archiveMonth";
    if (segments.length >= 3) return "archiveYear";
    return "archive";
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
    default:
      return "corporate";
  }
};

/* --------------------------------------------------------
 * OG subtitle fallback
 * ------------------------------------------------------ */
const OG_SUBTITLE_FALLBACK: Record<SEOLang, string> = {
  en: "Focused on scalable digital platforms and real business use.",
  ru: "С фокусом на масштабируемые цифровые платформы и реальные бизнес-задачи.",
  bg: "С фокус върху мащабируеми дигитални платформи и реална бизнес стойност.",
};

/* --------------------------------------------------------
 * normalize helper
 * ------------------------------------------------------ */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-zа-я0-9]+/gi, " ")
    .trim();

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

  const suffix =
    baseTitle === SEO_BASE.siteName ? "" : ` | ${SEO_BASE.siteName}`;

  const maxTitleLen = 70; // под Bing/SEO best practice
  const maxBaseLen = Math.max(1, maxTitleLen - suffix.length);

  const clampTitle = (s: string) => {
    if (s.length <= maxBaseLen) return s;

    // режем по слову, не по живому 🙂
    const cut = s.slice(0, maxBaseLen - 1);
    const lastSpace = cut.lastIndexOf(" ");
    const safe = lastSpace > 40 ? cut.slice(0, lastSpace) : cut;

    return `${safe}…`;
  };

  const finalBase =
    baseTitle === SEO_BASE.siteName ? SEO_BASE.siteName : clampTitle(baseTitle);

  const fullTitle = suffix ? `${finalBase}${suffix}` : finalBase;

  /* --------------------------------------------------------
   * Description
   * ------------------------------------------------------ */
  let desc =
    description?.trim() ||
    SEO_BASE.siteDescription[lang] ||
    SEO_BASE.siteDescription.en;

  if (autoDescriptionFromContent) {
    desc = generateSmartSubtitle(autoDescriptionFromContent, undefined, {
      lang,
    }).slice(0, 160);
  }

  /* --------------------------------------------------------
   * Subtitle Engine V9 (safe)
   * ------------------------------------------------------ */
  const subtitleTone: ToneProfile = tone ?? inferToneByPath(cleanPath);

  let aiSubtitleRaw = generateSmartSubtitle(desc, undefined, {
    lang,
    tone: subtitleTone,
    includeCta: includeCtaInSubtitle ?? false,
  }).slice(0, 100);

  // language guard
  if (detectLang(aiSubtitleRaw) !== lang) {
    aiSubtitleRaw = translateSubtitle(lang, aiSubtitleRaw);
  }

  let subtitle = aiSubtitleRaw;

  // remove leading title duplication
  if (subtitle.toLowerCase().startsWith(baseTitle.toLowerCase())) {
    subtitle = subtitle
      .slice(baseTitle.length)
      .replace(/^[\s\.\-–—:]+/, "")
      .trim();
  }

  // semantic overlap guard
  const titleWords = normalize(baseTitle).split(" ").filter(Boolean);
  const subtitleWords = normalize(subtitle).split(" ").filter(Boolean);

  const overlap =
    subtitleWords.filter((w) => titleWords.includes(w)).length /
    Math.max(1, subtitleWords.length);

  if (overlap > 0.6 || subtitleWords.length < 4) {
    subtitle = `${desc}. ${OG_SUBTITLE_FALLBACK[lang]}`;
  }

  /* --------------------------------------------------------
   * OG Image
   * ------------------------------------------------------ */
  const accentKey = inferOgAccent(cleanPath, ogAccent);

  const ogUrl = buildOgImageURL({
    title: baseTitle,
    subtitle,
    lang,
    accentKey,
    tag: ogTag,
  });

  const absoluteOg = absoluteOgUrl(ogUrl);

  // ✅ Next Metadata expects:
  // - openGraph.images: array of OG image objects (url/width/height/alt)
  // - twitter.images: array of string URLs
  const ogImage = {
    url: absoluteOg,
    width: 1200,
    height: 630,
    alt: baseTitle,
  };

  /* --------------------------------------------------------
   * OG type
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
      images: [ogImage],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [absoluteOg],
      creator: "@CorebitSystems",
      site: "@CorebitSystems",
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