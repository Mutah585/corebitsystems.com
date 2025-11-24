// src/seo/safeJsonLd.ts

import type { JSONLD } from "./jsonld/types"

/**
 * Безопасный JSON.stringify для JSON-LD.
 * Превращает < > & </script в безопасные escape-последовательности.
 */
export function safeJsonLdString(data: JSONLD | JSONLD[]) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/<\/script/gi, "<\\/script")
}
