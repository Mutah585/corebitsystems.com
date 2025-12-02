// src/seo/aiSubtitle.ts
import { generateSmartSubtitle, detectLang } from "./subtitle";

export function createAISubtitle(fullText: string, lang: string) {
  if (!fullText.trim()) return "Premium Digital Solutions";

  // определяем язык через AI-анализ
  const detected = detectLang(fullText);

  // AI делает короткую SEO-фразу
  const subtitle = generateSmartSubtitle(fullText, "");

  // финальная длина
  const max = detected === "ru" ? 70 : 60;

  return subtitle.length > max
    ? subtitle.slice(0, max) + "…"
    : subtitle;
}
