"use client";

import React, { useMemo } from "react";
import type { JSONLD } from "./jsonld/types";

interface SeoHeadProps {
  jsonLd?: JSONLD[] | null;
}

/* --------------------------------------------------------
 * Разрешённые @type для JSON-LD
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
 * Валидация схемы
 * ------------------------------------------------------ */
const isValidJsonLdShape = (schema: JSONLD): boolean => {
  const ctx = schema["@context"];
  const type = schema["@type"];

  return (
    typeof ctx === "string" &&
    ctx === "https://schema.org" &&
    typeof type === "string" &&
    ALLOWED_TYPES.has(type)
  );
};

/* --------------------------------------------------------
 * Хэш для дедупликации
 * ------------------------------------------------------ */
const hashString = (value: string): string => {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
};

/* --------------------------------------------------------
 * Ключ для дедупликации
 * ------------------------------------------------------ */
const buildDedupKeySource = (schema: JSONLD, json: string): string => {
  const type = schema["@type"] ?? "unknown";
  const url = typeof schema.url === "string" ? schema.url : "";
  const idField = typeof schema["@id"] === "string" ? schema["@id"] : "";
  const name = typeof schema.name === "string" ? schema.name : "";
  const headline = typeof schema.headline === "string" ? schema.headline : "";

  const source = `${type}::${url}::${idField}::${name}::${headline}`;
  return source || json;
};

/* --------------------------------------------------------
 * ID для <script>
 * ------------------------------------------------------ */
const buildScriptId = (schema: JSONLD, hash: string): string => {
  const rawId = schema["@id"];
  if (typeof rawId === "string" && rawId.trim().length > 0) {
    const safe = rawId.replace(/[^A-Za-z0-9\-\_:]/g, "_");
    return `corebit-jsonld-${safe}`;
  }
  return `corebit-jsonld-${hash}`;
};

/* --------------------------------------------------------
 * Тип для data-schema-type
 * ------------------------------------------------------ */
const getSchemaTypeLabel = (schema: JSONLD): string => {
  return typeof schema["@type"] === "string" ? schema["@type"] : "Unknown";
};

/* --------------------------------------------------------
 * Проверка ISO-даты (dev only)
 * ------------------------------------------------------ */
const isIsoDateLike = (value: unknown): boolean => {
  if (typeof value !== "string") return false;
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) ||
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)
  );
};

/* --------------------------------------------------------
 * SeoHead 5.1 — строгий и безопасный
 * ------------------------------------------------------ */
export const SeoHead: React.FC<SeoHeadProps> = ({ jsonLd }) => {
  const scripts = useMemo(() => {
    const input = Array.isArray(jsonLd) ? jsonLd : [];
    const seen = new Set<string>();
    const result: Array<{ id: string; json: string; schemaType: string }> = [];

    for (const schema of input) {
      if (!schema || typeof schema !== "object") continue;

      if (!isValidJsonLdShape(schema)) {
        if (process.env.NODE_ENV !== "production") {
          console.warn("[SeoHead] Skipped invalid JSON-LD:", schema);
        }
        continue;
      }

      let json: string;
      try {
        json = JSON.stringify(schema);
      } catch {
        if (process.env.NODE_ENV !== "production") {
          console.warn("[SeoHead] Skipped non-serializable JSON-LD:", schema);
        }
        continue;
      }

      const source = buildDedupKeySource(schema, json);
      const hash = hashString(source);

      if (seen.has(hash)) continue;
      seen.add(hash);

      if (process.env.NODE_ENV !== "production" && schema["@type"] === "Article") {
        const datePublished = (schema as { datePublished?: unknown }).datePublished;
        if (datePublished && !isIsoDateLike(datePublished)) {
          console.warn("[SeoHead] Article has non-ISO datePublished:", datePublished);
        }
      }

      const id = buildScriptId(schema, hash);
      const schemaType = getSchemaTypeLabel(schema);

      result.push({ id, json, schemaType });
    }

    return result;
  }, [jsonLd]);

  if (scripts.length === 0) return null;

  return (
    <>
      {scripts.map(({ id, json, schemaType }) => (
        <script
          key={id}
          id={id}
          type="application/ld+json"
          data-schema-type={schemaType}
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </>
  );
};

/* --------------------------------------------------------
 * Alias export для совместимости
 * ------------------------------------------------------ */
export { SeoHead as StructuredData };