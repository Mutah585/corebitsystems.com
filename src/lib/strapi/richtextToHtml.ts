/* ============================================================
   Local Strapi Rich Text (Blocks) types
============================================================ */

interface StrapiTextNode {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  link?: {
    url: string;
  };
}

interface StrapiBlockBase {
  type: string;
  children?: StrapiTextNode[];
}

interface StrapiParagraphBlock extends StrapiBlockBase {
  type: "paragraph";
}

interface StrapiHeadingBlock extends StrapiBlockBase {
  type: "heading";
  level?: number;
}

interface StrapiListItem {
  type: "list-item";
  children?: StrapiTextNode[];
}

interface StrapiListBlock {
  type: "list";
  format?: "ordered" | "unordered";
  children?: StrapiListItem[];
}

type StrapiRichTextBlock =
  | StrapiParagraphBlock
  | StrapiHeadingBlock
  | StrapiListBlock;

/* ============================================================
   Utils
============================================================ */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderInline(children?: StrapiTextNode[]): string {
  if (!children) return "";

  return children
    .map((node) => {
      let text = escapeHtml(node.text ?? "");

      if (node.bold) text = `<strong>${text}</strong>`;
      if (node.italic) text = `<em>${text}</em>`;
      if (node.code) text = `<code>${text}</code>`;

      if (node.link?.url) {
        const href = escapeHtml(node.link.url);
        return `<a href="${href}" rel="noopener noreferrer" target="_blank">${text}</a>`;
      }

      return text;
    })
    .join("");
}

/* ============================================================
   Main renderer (SEO SAFE)
============================================================ */

export function richTextToHtml(blocks: unknown): string {
  if (!Array.isArray(blocks)) return "";

  return (blocks as StrapiRichTextBlock[])
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return `<p>${renderInline(block.children)}</p>`;

        case "heading": {
          /**
           * ❗ SEO RULE:
           * - H1 ЗАПРЕЩЁН в контенте
           * - CMS может прислать level=1 → принудительно делаем h2
           * - Допустимый диапазон: h2–h6
           */
          const rawLevel =
            typeof block.level === "number" ? block.level : 2;

          const safeLevel =
            rawLevel < 2 ? 2 : rawLevel > 6 ? 6 : rawLevel;

          return `<h${safeLevel}>${renderInline(block.children)}</h${safeLevel}>`;
        }

        case "list": {
          const tag = block.format === "ordered" ? "ol" : "ul";

          const items =
            block.children
              ?.map((li) => `<li>${renderInline(li.children)}</li>`)
              .join("") ?? "";

          return `<${tag}>${items}</${tag}>`;
        }

        default:
          return "";
      }
    })
    .join("");
}
