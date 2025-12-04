// src/seo/aiSubtitle.ts
import { generateSmartSubtitle, detectLang } from "./subtitle";
import { translateSubtitle } from "./ai/translate";
import type { SEOLang } from "./config";

export function createAISubtitle(fullText: string, lang: SEOLang) {
  if (!fullText.trim()) return "Premium Digital Solutions";

  const auto = detectLang(fullText);        // определяем реальный язык
  const smart = generateSmartSubtitle(fullText, ""); // достаём фразу

  const max = auto === "ru" ? 70 : 60;

  const limited = smart.length > max ? smart.slice(0, max) + "…" : smart;

  // ‼️ ВОТ ЭТА СТРОКА — ключевая
  return translateSubtitle(lang, limited);
}
