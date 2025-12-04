// src/seo/ai/summary.ts
export function aiShortSummary(text: string): string {
  if (!text) return "Premium digital solutions for your business";

  const cleaned = text
    .replace(/[\n\r]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= 120) return cleaned;

  const sentences = cleaned.split(/[.!?]/).map(s => s.trim());

  const important = sentences
    .filter(s => s.length > 30)
    .slice(0, 2)
    .join(". ");

  return important.length > 50
    ? important
    : cleaned.slice(0, 150);
}
