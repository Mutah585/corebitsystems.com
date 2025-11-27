// src/seo/SeoHead.tsx

import type { JSONLD } from "./jsonld/types";
import { safeJsonLdString } from "./safeJsonLd";

export function SeoHead({ jsonLd }: { jsonLd?: JSONLD[] | null }) {
  if (!jsonLd || jsonLd.length === 0) return null;

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdString(schema),
          }}
        />
      ))}
    </>
  );
}

export { SeoHead as StructuredData };
