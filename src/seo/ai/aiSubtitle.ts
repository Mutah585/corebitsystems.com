// src/seo/ai/aiSubtitle.ts
import type { SEOLang } from "../config";
import { generateSmartSubtitle } from "../subtitle";
import { aiShortSummary } from "./summary";

interface AISubtitleInput {
  lang: SEOLang;
  title: string;
  description?: string;
  content?: string;
}

/**
 * Универсальный AI-subtitle helper:
 * - если есть description → берём его
 * - если есть content → делаем короткий summary
 * - иначе работаем только от title
 */
export function createAISubtitle(input: AISubtitleInput): string {
  const { lang, title } = input;

  let base = input.description?.trim();

  if (!base && input.content) {
    base = aiShortSummary(input.content);
  }

  if (!base) {
    base = title;
  }

  return generateSmartSubtitle(title, base, lang);
}
