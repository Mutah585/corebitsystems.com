// src/seo/SeoHead.tsx
import type { JSONLD } from "./jsonld/types";
import { safeJsonLdString } from "./safeJsonLd";

/**
 * Renders JSON-LD schemas safely with:
 * - deduplication
 * - stable keys
 * - XSS-safe serialization
 */
export function SeoHead({ jsonLd }: { jsonLd?: JSONLD[] | null }) {
  if (!jsonLd || jsonLd.length === 0) return null;

  const seen = new Set<string>();

  const uniqueSchemas = jsonLd.filter((schema) => {
    if (!schema || !schema["@type"]) return false;

    const key = `${schema["@type"]}::${String(
      typeof schema.url === "string" ? schema.url : schema.name ?? ""
    )}`;

    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (uniqueSchemas.length === 0) return null;

  return (
    <>
      {uniqueSchemas.map((schema) => {
        const key = `${schema["@type"]}::${String(
          typeof schema.url === "string" ? schema.url : schema.name ?? ""
        )}`;

        return (
          <script
            key={key}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: safeJsonLdString(schema),
            }}
          />
        );
      })}
    </>
  );
}

export { SeoHead as StructuredData };
