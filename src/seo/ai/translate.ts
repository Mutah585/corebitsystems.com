// src/seo/ai/translate.ts
import type { SEOLang } from "../config";

/**
 * Мини-словарь для коротких маркетинговых фраз / слоганов.
 * Не AI-перевод, а безопасная замена известных слов.
 */
export const DICT: Record<SEOLang, Record<string, string>> = {
  en: {
    premium: "premium",
    digital: "digital",
    solutions: "solutions",
    web: "web",
    development: "development",
    mobile: "mobile",
    apps: "apps",
    business: "business",
    systems: "systems",
    corebit: "Corebit",
  },

  ru: {
    premium: "премиальная",
    digital: "цифровая",
    solutions: "решения",
    web: "веб",
    development: "разработка",
    mobile: "мобильная",
    apps: "приложения",
    business: "бизнеса",
    systems: "системы",
    corebit: "Corebit",
  },

  bg: {
    premium: "премиум",
    digital: "дигитални",
    solutions: "решения",
    web: "уеб",
    development: "разработка",
    mobile: "мобилни",
    apps: "приложения",
    business: "бизнеса",
    systems: "системи",
    corebit: "Corebit",
  },
};

/**
 * Лёгкая подстановка словаря.
 * Используется только для очень коротких слоганов при необходимости.
 */
export function translateSubtitle(lang: SEOLang, subtitle: string): string {
  const dict = DICT[lang];

  return subtitle
    .split(/\s+/g)
    .map((word) => {
      const raw = word.trim();
      if (!raw) return raw;

      const stripped = raw.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "");
      const mapped = dict[stripped];

      if (!mapped) return raw;

      const isCapitalized = raw[0] === raw[0]?.toUpperCase();
      return isCapitalized
        ? mapped.charAt(0).toUpperCase() + mapped.slice(1)
        : mapped;
    })
    .join(" ");
}
