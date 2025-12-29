// src/seo/safeJsonLd.ts

import type { JSONLD } from "./jsonld/types";

/**
 * Безопасный JSON.stringify для JSON-LD.
 *
 * Защищает от XSS через </script> при использовании внутри:
 * <script type="application/ld+json" dangerouslySetInnerHTML />
 *
 * Реальная модель угроз:
 * - выход из <script> через HTML
 * - edge cases старых JS-движков
 *
 * НЕ санитайзер. НЕ валидатор. Только безопасное экранирование.
 */
export function safeJsonLdString(data: JSONLD | JSONLD[]): string {
  let json: string;

  try {
    json = JSON.stringify(data);
  } catch (err) {
    console.error("JSON-LD serialization failed", err);
    return "null";
  }

  return json
    // КРИТИЧНО: защита от </script> и HTML-инъекций
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    // Защита от U+2028 / U+2029 (edge-case старых браузеров)
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}