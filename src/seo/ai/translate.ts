// src/seo/translate.ts
import type { SEOLang } from "../config";

// Полный словарь переводов под OG subtitle
export const DICT: Record<SEOLang, Record<string, string>> = {
  en: {
    premium: "Premium",
    web: "Web",
    development: "Development",
    mobile: "Mobile",
    apps: "Apps",
    solutions: "Solutions",
    business: "Business",
  },

  ru: {
    premium: "Премиальная",
    web: "веб",
    development: "разработка",
    mobile: "мобильная",
    apps: "приложения",
    solutions: "решения",
    business: "бизнеса",
  },

  bg: {
    premium: "Премиум",
    web: "уеб",
    development: "разработка",
    mobile: "мобилни",
    apps: "приложения",
    solutions: "решения",
    business: "бизнеса",
  },
};

// Перевод OG-subtitle по словарю
export function translateSubtitle(lang: SEOLang, subtitle: string): string {
  const dict = DICT[lang]; // ← теперь TS доволен

  return subtitle
    .split(" ")
    .map((word) => {
      const key = word.toLowerCase();
      return dict[key] ?? word;
    })
    .join(" ");
}
