
export interface TocItem {
  id: string;
  text: string;
  level: number; // 2 = h2, 3 = h3
}

export function generateToc(html: string): TocItem[] {
  const regex = /<(h2|h3)>(.*?)<\/\1>/g;
  const items: TocItem[] = [];

  let match;
  while ((match = regex.exec(html)) !== null) {
    const tag = match[1];
    const text = match[2];
    const level = tag === "h2" ? 2 : 3;

    const id = text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

    items.push({ id, text, level });
  }

  return items;
}
