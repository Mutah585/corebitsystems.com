// src/lib/blog/coverPrompt.ts

const CATEGORY_MAP: Record<string, string> = {
  business: "business strategy and modern digital presence",
  "mobile development": "mobile app engineering and product scalability",
  automation: "automation, CRM systems and workflow integration",
  web: "modern web development, UX and high-performance websites",
};

/**
 * Детерминированный маленький хеш для выбора типа изображения
 */
function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return hash;
}

interface CoverPromptInput {
  slug: string;
  title: string;
  category?: string | null;
  lang?: string | null;
}

export function buildArticleCoverPrompt({
  slug,
  title,
  category,
  lang,
}: CoverPromptInput): string {
  const cleanTitle = title.trim();
  const topic =
    (category && CATEGORY_MAP[category.toLowerCase()]) ||
    "modern digital products, UX and web technologies";

  const idx = hashSlug(slug) % 4;

  /**
   * Персона и сцена — детерминированный выбор под Corebit Systems
   */
  const personaVariants = [
    // 0 — женщина
    "a confident professional woman in a premium tech office, observing floating holographic UI panels, cinematic rim lighting",

    // 1 — мужчина
    "a focused professional man reviewing holographic analytics dashboards, deep contrast lighting, soft ambient glow",

    // 2 — команда
    "a small diverse tech team collaborating around glowing holographic interface projections, depth of field, soft volumetric light",

    // 3 — абстракция
    "abstract holographic composition of UI cards, charts and digital panels without people, geometric lighting, dark premium atmosphere",
  ];

  const persona = personaVariants[idx];

  /**
   * Запрещаем любой текст в изображении
   */
  const noTextRule =
    "no text, no letters, no typography, no readable words, no symbols resembling text";

  /**
   * Заметка о языке интерфейса
   */
  const langNote =
    lang === "ru"
      ? "avoid Cyrillic completely; interface elements should contain abstract English-style shapes only"
      : lang === "bg"
      ? "UI elements should be neutral and abstract, no readable text"
      : "UI elements must be abstract without readable words";

  /**
   * Итоговый премиальный промпт
   */
  return [
    `Premium cinematic tech illustration for an article titled "${cleanTitle}".`,
    `Subject: ${topic}.`,
    `${persona}, surrounded by floating holographic UI cards, dashboards and panels.`,
    "Dark navy–black premium background, soft gradients, turquoise & cyan glow in Corebit Systems style.",
    "Highly detailed lighting, soft reflections, ambient particles, clean digital aesthetic.",
    "Ultra-sharp 4k render, cinematic light, premium contrast, no logos.",
    noTextRule + ", " + langNote + ".",
  ].join(" ");
}
