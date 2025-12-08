// src/lib/blog/toc.ts

export interface TocItem {
  id: string;
  text: string;
  level: number; // 2 = h2, 3 = h3
}

/**
 * Универсальный slug для заголовков:
 * - вычищает HTML внутри
 * - нормализует диакритику
 * - поддерживает латиницу + кириллицу
 */
function slugifyHeading(raw: string): string {
  const plain = raw.replace(/<[^>]+>/g, "").trim();
  if (!plain) return "";

  return plain
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // убрать диакритику
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\u0400-\u04FF-]/g, ""); // латиница + кириллица + цифры + -
}

/**
 * Проставляет id на все h2/h3, если их нет.
 * Возвращает HTML, готовый для рендера и TOC.
 */
export function addIdsToHeadings(html: string): string {
  let counter = 0;

  return html.replace(
    /<(h2|h3)([^>]*)>(.*?)<\/\1>/g,
    (match, tag, attrs, inner) => {
      const attrString = String(attrs ?? "");

      // Если id уже есть — ничего не трогаем
      const existingIdMatch = attrString.match(/\sid=["']([^"']+)["']/);
      if (existingIdMatch?.[1]) {
        return match;
      }

      let id = slugifyHeading(inner);
      if (!id) {
        counter += 1;
        id = `section-${counter}`;
      }

      const cleanedAttrs = attrString.trim();
      const attrsWithSpace = cleanedAttrs ? ` ${cleanedAttrs}` : "";

      return `<${tag} id="${id}"${attrsWithSpace}>${inner}</${tag}>`;
    }
  );
}

/**
 * Строит TOC из HTML (ожидается, что там уже есть id у заголовков).
 */
export function generateToc(html: string): TocItem[] {
  const regex = /<(h2|h3)([^>]*)>(.*?)<\/\1>/g;
  const items: TocItem[] = [];

  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const tag = match[1] as "h2" | "h3";
    const attrs = String(match[2] ?? "");
    const inner = match[3];

    const level = tag === "h2" ? 2 : 3;

    const idMatch = attrs.match(/\sid=["']([^"']+)["']/);
    const id = idMatch?.[1] ?? slugifyHeading(inner);
    const text = inner.replace(/<[^>]+>/g, "").trim();

    if (!text || !id) continue;

    items.push({ id, text, level });
  }

  return items;
}
