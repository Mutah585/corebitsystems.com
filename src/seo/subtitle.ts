// src/seo/subtitle.ts
import type { SEOLang } from "./config";

// стоп-слова для EN
const EN_STOPWORDS = new Set([
  "the",
  "and",
  "with",
  "your",
  "this",
  "that",
  "from",
  "page",
  "for",
  "into",
  "about",
  "over",
  "under",
  "our",
  "you",
  "we",
]);

// стоп-слова для кириллицы (RU/BG)
const RU_STOPWORDS = new Set([
  "и",
  "или",
  "для",
  "как",
  "что",
  "это",
  "в",
  "во",
  "на",
  "над",
  "под",
  "из",
  "к",
  "от",
  "до",
  "мы",
  "вы",
  "они",
  "ваш",
  "ваши",
  "наш",
  "наши",
  "то",
  "чем",
  "тем",
]);

// простое определение кириллица / латиница
export function detectLang(text: string): "ru" | "en" {
  return /[а-яёА-ЯЁ]/.test(text) ? "ru" : "en";
}

function cleanText(text: string): string {
  return text.replace(/[\n\r]+/g, " ").replace(/\s+/g, " ").trim();
}

function truncateAtWordBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength + 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return lastSpace >= 0
    ? sliced.slice(0, lastSpace) + "…"
    : text.slice(0, maxLength) + "…";
}

function extractPhrase(title: string, description?: string): string | null {
  const combined = cleanText(`${title}. ${description ?? ""}`);
  if (!combined) return null;

  const sentences = combined
    .split(/[.!?…]+/g)
    .map((s) => s.trim())
    .filter(Boolean);

  const normalizedTitle = title.toLowerCase();

  return (
    sentences.find(
      (s) =>
        s.length > 20 &&
        s.length < 120 &&
        s.toLowerCase() !== normalizedTitle,
    ) || sentences[0] || null
  );
}

function extractKeywords(
  text: string,
  lang: "ru" | "en",
  maxWords = 7,
): string | null {
  const tokens = text
    .toLowerCase()
    .split(/[\s,;:"'«»()\-–—/]+/g)
    .map((t) => t.replace(/^[^a-zа-яё0-9]+|[^a-zа-яё0-9]+$/gi, ""))
    .filter(Boolean);

  const stop = lang === "ru" ? RU_STOPWORDS : EN_STOPWORDS;

  const important: string[] = [];
  const seen = new Set<string>();

  for (const token of tokens) {
    if (token.length <= 3) continue;
    if (stop.has(token)) continue;
    if (seen.has(token)) continue;

    seen.add(token);
    important.push(token);

    if (important.length >= maxWords) break;
  }

  if (important.length === 0) return null;

  return important.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}

/**
 * V5 — язык задаётся через SEOLang,
 * внутренняя логика использует 2 профиля: "ru" (кириллица) и "en" (латиница).
 * Любой не-ru язык попадает в профиль en/ru по группам.
 */
export function generateSmartSubtitle(
  title: string,
  description?: string,
  forcedLang?: SEOLang,
) {
  const raw = `${title} ${description ?? ""}`.trim();
  if (!raw) return "Premium web development & mobile apps";

  const internalLang: "ru" | "en" =
    forcedLang === "ru"
      ? "ru"
      : forcedLang === "en"
        ? "en"
        : forcedLang === "bg"
          ? "ru"
          : detectLang(raw);

  const phrase = extractPhrase(title, description);
  if (phrase) {
    const cleaned = cleanText(phrase);
    const limited = truncateAtWordBoundary(
      cleaned,
      internalLang === "ru" ? 70 : 60,
    );
    if (limited.split(" ").length <= 10) return limited;
  }

  const keywords = extractKeywords(raw, internalLang, 7);
  if (keywords) return keywords;

  const fallback = cleanText(raw).split(" ").slice(0, 10).join(" ");
  return truncateAtWordBoundary(fallback, internalLang === "ru" ? 70 : 60);
}
