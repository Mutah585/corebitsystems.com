// src/seo/ai/translate.ts — SEO Translation Engine V4

import type { SubtitleLang } from "../subtitle";

/* --------------------------------------------------------
 * Tone dictionary (helps keep nuance)
 * ------------------------------------------------------ */
const TONE_MAP: Record<SubtitleLang, Record<string, string>> = {
  en: {
    premium: "premium",
    expert: "expert",
    trusted: "trusted",
    digital: "digital",
  },
  ru: {
    premium: "премиальный",
    expert: "экспертный",
    trusted: "надёжный",
    digital: "цифровой",
  },
  bg: {
    premium: "премиум",
    expert: "експертен",
    trusted: "надежден",
    digital: "дигитален",
  },
};

/* --------------------------------------------------------
 * Industry keywords (keeps correctness of IT/SaaS/Fintech)
 * ------------------------------------------------------ */
const INDUSTRY_MAP: Record<SubtitleLang, Record<string, string>> = {
  en: {
    fintech: "fintech",
    ecommerce: "ecommerce",
    saas: "SaaS",
    crm: "CRM",
  },
  ru: {
    fintech: "финтех",
    ecommerce: "e-commerce",
    saas: "SaaS",
    crm: "CRM-системы",
  },
  bg: {
    fintech: "финтех",
    ecommerce: "e-commerce",
    saas: "SaaS",
    crm: "CRM системи",
  },
};

/* --------------------------------------------------------
 * CTA Mapper (to preserve correct localized CTA)
 * ------------------------------------------------------ */
const CTA_MAP: Record<SubtitleLang, string[]> = {
  en: [
    "Build with experts.",
    "Start your project today.",
    "Launch with confidence.",
  ],
  ru: [
    "Стройте с экспертами.",
    "Запустите проект уже сегодня.",
    "Создавайте уверенно.",
  ],
  bg: [
    "Създавайте с експерти.",
    "Стартирайте проекта си още днес.",
    "Започнете с увереност.",
  ],
};

/* --------------------------------------------------------
 * Very light translator (NOT ML, but rule-based)
 * ------------------------------------------------------ */
function naiveTranslateTo(lang: SubtitleLang, text: string): string {
  if (lang === "en") return text; // оригинал

  // минимальные ручные карты (чтобы не делать машинный перевод)
  const RU_MAP: Record<string, string> = {
    premium: "премиальный",
    solutions: "решения",
    products: "продукты",
    experts: "эксперты",
    digital: "цифровой",
  };

  const BG_MAP: Record<string, string> = {
    premium: "премиум",
    solutions: "решения",
    products: "продукти",
    experts: "експерти",
    digital: "дигитален",
  };

  const dict = lang === "ru" ? RU_MAP : BG_MAP;

  return text
    .split(" ")
    .map((w) => dict[w.toLowerCase()] ?? w)
    .join(" ");
}

/* --------------------------------------------------------
 * Normalizer (fix duplicates, trim, remove double spaces)
 * ------------------------------------------------------ */
function normalize(text: string): string {
  return text
    .replace(/\b(\w+)\s+\1\b/gi, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/* --------------------------------------------------------
 * Main function — translateSubtitle(lang, text)
 * ------------------------------------------------------ */
export function translateSubtitle(
  lang: SubtitleLang,
  text: string
): string {
  if (!text) return "";

  const lower = text.toLowerCase();

  // 1 — preserve CTA if present
  const ctaPreserved =
    CTA_MAP.en.find((cta) => text.includes(cta)) ||
    CTA_MAP.ru.find((cta) => text.includes(cta)) ||
    CTA_MAP.bg.find((cta) => text.includes(cta));

  // remove CTA from base text temporarily
  let base = ctaPreserved ? text.replace(ctaPreserved, "").trim() : text;

  // 2 — industry keywords consistency
  const industryMap = INDUSTRY_MAP[lang];
  Object.entries(industryMap).forEach(([key, translated]) => {
    if (lower.includes(key)) {
      base = base.replace(new RegExp(key, "gi"), translated);
    }
  });

  // 3 — tone enhancement
  const toneMap = TONE_MAP[lang];
  Object.entries(toneMap).forEach(([key, translated]) => {
    base = base.replace(new RegExp(key, "gi"), translated);
  });

  // 4 — naive lexical translation
  let translated = naiveTranslateTo(lang, base);

  // 5 — normalize
  translated = normalize(translated);

  // 6 — reattach CTA if exists
  if (ctaPreserved) {
    const localizedCTA =
      CTA_MAP[lang][CTA_MAP.en.indexOf(ctaPreserved)] ||
      CTA_MAP[lang][0];

    translated = `${translated} — ${localizedCTA}`;
  }

  return translated;
}
