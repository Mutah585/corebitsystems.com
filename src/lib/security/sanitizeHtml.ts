// src/lib/security/sanitizeHtml.ts
import { unified } from "unified";
import rehypeParse from "rehype-parse";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import type { Schema } from "hast-util-sanitize";

const schema: Schema = {
  ...defaultSchema,

  // ✅ ЯВНО разрешённые теги
  tagNames: [
    "h1","h2","h3","h4","h5","h6",
    "p","br","hr",
    "ul","ol","li",
    "strong","em","b","i","u","s",
    "a",
    "blockquote",
    "pre","code",
    "img","figure","figcaption",
    "table","thead","tbody","tr","th","td",
    "span","div",
    // iframe ❌ intentionally omitted
  ],

  attributes: {
    ...defaultSchema.attributes,

    "*": ["class", "id"],

    a: ["href", "title", "rel", "target"],
    img: ["src", "alt", "width", "height", "loading", "decoding"],
    code: ["class"],
    pre: ["class"],
  },

  protocols: {
    ...defaultSchema.protocols,
    href: ["http", "https", "mailto", "tel"],
    src: ["http", "https"],
  },

  // защита от DOM clobbering
  clobberPrefix: "user-content-",
};

const processor = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeSanitize, schema)
  .use(rehypeStringify);

export async function sanitizeHtml(html: string): Promise<string> {
  if (typeof html !== "string") return "";
  if (html.length > 1_000_000) return "";

  try {
    const file = await processor.process(html);
    return String(file);
  } catch (err) {
    console.error("sanitizeHtml failed", err);
    return "";
  }
}
