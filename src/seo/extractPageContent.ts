// src/seo/extractPageContent.ts

export interface PageContentInput {
  title?: string;
  subtitle?: string;
  sections?: string[];
}

export function extractPageContent(data: PageContentInput): string {
  const blocks: string[] = [];

  if (data.title) blocks.push(data.title);
  if (data.subtitle) blocks.push(data.subtitle);

  if (data.sections && data.sections.length > 0) {
    for (const s of data.sections) {
      if (typeof s === "string" && s.trim().length > 0) {
        blocks.push(s.trim());
      }
    }
  }

  // объединяем → ограничиваем размер
  return blocks.join(" ").replace(/\s+/g, " ").trim().slice(0, 500);
}
