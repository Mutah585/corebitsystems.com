// src/lib/security/sanitizeHtml.ts
import { unified } from "unified";
import rehypeParse from "rehype-parse";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import type { Schema } from "hast-util-sanitize";

const schema: Schema = {
  ...defaultSchema,

  tagNames: (defaultSchema.tagNames || []).filter(
    (tag) => !["svg", "math", "iframe", "object", "embed"].includes(tag)
  ),

  attributes: {
    ...defaultSchema.attributes,
    "*": ["className", "id"],
    a: ["href", "title", "rel", "target"],
    img: ["src", "alt", "width", "height", "loading"],
    code: ["className"],
  },

  protocols: {
    ...defaultSchema.protocols,
    href: ["http", "https", "mailto", "tel"],
    src: ["http", "https"],
  },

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
