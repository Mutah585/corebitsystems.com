// ★★★★★ SeoHead 6.0 — идеальная серверная версия
// (никаких рассинхронов, стабильная сериализация, чистый SSR)

import React from "react";
import type { JSONLD } from "./jsonld/types";

/* --------------------------------------------------------
 * Допустимые типы
 * ------------------------------------------------------ */
const ALLOWED_TYPES = new Set<string>([
  "Organization",
  "WebSite",
  "WebPage",
  "BreadcrumbList",
  "Service",
  "Product",
  "Article",
]);

/* --------------------------------------------------------
 * Проверка валидности схемы
 * ------------------------------------------------------ */
const isValidJsonLd = (schema: JSONLD): boolean => {
  if (!schema || typeof schema !== "object") return false;

  return (
    schema["@context"] === "https://schema.org" &&
    typeof schema["@type"] === "string" &&
    ALLOWED_TYPES.has(schema["@type"])
  );
};

/* --------------------------------------------------------
 * Стабильный stringify (фиксированный порядок ключей)
 * ------------------------------------------------------ */
const stableStringify = (obj: Record<string, unknown>): string => {
  const keys = Object.keys(obj).sort();
  return JSON.stringify(obj, keys);
};

/* --------------------------------------------------------
 * Получить ключ для дедупликации
 * ------------------------------------------------------ */
const getPrimaryKey = (schema: JSONLD): string | undefined => {
  if (typeof schema["@id"] === "string") return schema["@id"];
  if (typeof schema.url === "string") return schema.url;
  return undefined;
};

/* --------------------------------------------------------
 * Генерация ID скрипта
 * ------------------------------------------------------ */
const buildScriptId = (schema: JSONLD, stableJson: string): string => {
  // 1) Если есть @id — это лучший и стабильный ключ
  if (schema["@id"] && typeof schema["@id"] === "string") {
    const safe = schema["@id"].replace(/[^A-Za-z0-9\-\_:]/g, "_");
    return `corebit-jsonld-${safe}`;
  }

  // 2) Иначе fallback — хэш от стабильного JSON
  let hash = 0;
  for (let i = 0; i < stableJson.length; i++) {
    hash = (hash << 5) - hash + stableJson.charCodeAt(i);
    hash |= 0;
  }
  return `corebit-jsonld-${Math.abs(hash).toString(36)}`;
};

/* --------------------------------------------------------
 * Тип на data-schema-type
 * ------------------------------------------------------ */
const getSchemaTypeLabel = (schema: JSONLD): string => {
  return typeof schema["@type"] === "string" ? schema["@type"] : "Unknown";
};

/* --------------------------------------------------------
 * Главный компонент — теперь SERVER COMPONENT
 * ------------------------------------------------------ */
export const SeoHead = ({ jsonLd }: { jsonLd?: JSONLD[] | null }) => {
  if (!Array.isArray(jsonLd) || jsonLd.length === 0) return null;

  const seen = new Set<string>();
  const scripts: Array<{ id: string; json: string; type: string }> = [];

  for (const schema of jsonLd) {
    if (!isValidJsonLd(schema)) continue;

    // Фиксированное сериализованное содержимое
    const json = stableStringify(schema);

    // Дедупликация по @id/url/JSON
    const primary = getPrimaryKey(schema) ?? json;
    if (seen.has(primary)) continue;
    seen.add(primary);

    const id = buildScriptId(schema, json);
    const type = getSchemaTypeLabel(schema);

    scripts.push({ id, json, type });
  }

  if (scripts.length === 0) return null;

  return (
    <>
      {scripts.map(({ id, json, type }) => (
        <script
          key={id}
          id={id}
          type="application/ld+json"
          data-schema-type={type}
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </>
  );
};

export { SeoHead as StructuredData };
