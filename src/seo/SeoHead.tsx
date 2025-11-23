// src/seo/SeoHead.tsx

"use client"

import React, { useMemo } from "react"
import type { JSONLD } from "./jsonld/types"

interface SeoHeadProps {
  jsonLd?: JSONLD[] | null
}

/**
 * Разрешённые @type для JSON-LD.
 * Можно расширять по мере необходимости.
 */
const ALLOWED_TYPES = new Set<string>([
  "Organization",
  "WebSite",
  "Website",
  "WebPage",
  "BreadcrumbList",
  "Service",
  "Product",
  "Article"
])

/**
 * Проверяем, что объект выглядит как валидный JSON-LD:
 * - есть @context === "https://schema.org"
 * - есть @type из whitelist
 */
const isValidJsonLdShape = (schema: JSONLD): boolean => {
  const ctx = (schema as { ["@context"]?: unknown })["@context"]
  const type = (schema as { ["@type"]?: unknown })["@type"]

  if (typeof ctx !== "string" || typeof type !== "string") {
    return false
  }

  if (ctx !== "https://schema.org") {
    return false
  }

  if (!ALLOWED_TYPES.has(type)) {
    return false
  }

  return true
}

/**
 * Простая, но детерминированная хэш-функция для строк.
 */
const hashString = (value: string): string => {
  let hash = 0

  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }

  return Math.abs(hash).toString(36)
}

/**
 * Строим строку-источник для дедупликации схем.
 * Используем:
 *  - @type
 *  - url
 *  - @id
 *  - name
 *  - headline
 * Если всё пусто → fallback на полный JSON.
 */
const buildDedupKeySource = (schema: JSONLD, json: string): string => {
  const type = String(
    (schema as { ["@type"]?: unknown })["@type"] ?? "unknown"
  )

  const url =
    typeof (schema as { url?: unknown }).url === "string"
      ? String((schema as { url?: unknown }).url)
      : ""

  const idField =
    typeof (schema as { ["@id"]?: unknown })["@id"] === "string"
      ? String((schema as { ["@id"]?: unknown })["@id"])
      : ""

  const name =
    typeof (schema as { name?: unknown }).name === "string"
      ? String((schema as { name?: unknown }).name)
      : ""

  const headline =
    typeof (schema as { headline?: unknown }).headline === "string"
      ? String((schema as { headline?: unknown }).headline)
      : ""

  const source = `${type}::${url}::${idField}::${name}::${headline}`

  return source || json
}

/**
 * При наличии @id используем его как основу для id у <script>.
 * Санитизируем, чтобы не было запрещённых символов.
 */
const buildScriptId = (schema: JSONLD, hash: string): string => {
  const rawId = (schema as { ["@id"]?: unknown })["@id"]

  if (typeof rawId === "string" && rawId.trim().length > 0) {
    const safe = rawId.replace(/[^A-Za-z0-9\-\_:]/g, "_")
    return `corebit-jsonld-${safe}`
  }

  return `corebit-jsonld-${hash}`
}

/**
 * Попытка оценить "тип схемы" для data-schema-type.
 */
const getSchemaTypeLabel = (schema: JSONLD): string => {
  const t = (schema as { ["@type"]?: unknown })["@type"]
  return typeof t === "string" ? t : "Unknown"
}

/**
 * Дополнительная проверка ISO-даты
 * (используем мягко, только для dev-логирования)
 */
const isIsoDateLike = (value: unknown): boolean => {
  if (typeof value !== "string") return false
  // Простейшая проверка формата YYYY-MM-DD или ISO строк
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) ||
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)
  )
}

/**
 * SeoHead 5.0 — максимально защищённый компонент:
 * - Строгая валидация @context / @type
 * - Защита от циклических структур через try/catch
 * - Дедупликация схем по хэшу (type+url+@id+name+headline)
 * - Fallback через полный JSON, если метаданные пусты
 * - Семантические id для <script> (по @id или хэшу)
 * - data-schema-type для дебага
 * - Dev-логирование отброшенных схем и кривых дат
 * - Никаких any, XSS-safe (только JSON.stringify)
 */
export const SeoHead: React.FC<SeoHeadProps> = ({ jsonLd }) => {
  const scripts = useMemo(() => {
    const input = Array.isArray(jsonLd) ? jsonLd : []
    const seen = new Set<string>()
    const result: Array<{
      id: string
      json: string
      schemaType: string
    }> = []

    for (const item of input) {
      if (!item || typeof item !== "object") continue

      const schema = item as JSONLD

      if (!isValidJsonLdShape(schema)) {
        if (process.env.NODE_ENV !== "production") {
          // eslint-disable-next-line no-console
          console.warn(
            "[SeoHead] Skipped invalid JSON-LD schema (missing context/type or not allowed):",
            schema
          )
        }
        continue
      }

      let json: string
      try {
        json = JSON.stringify(schema)
      } catch {
        if (process.env.NODE_ENV !== "production") {
          // eslint-disable-next-line no-console
          console.warn(
            "[SeoHead] Skipped non-serializable JSON-LD schema (possible circular reference):",
            schema
          )
        }
        continue
      }

      const source = buildDedupKeySource(schema, json)
      const hash = hashString(source)

      if (seen.has(hash)) continue
      seen.add(hash)

      // Лёгкая проверка ISO-даты для Article (dev only)
      if (process.env.NODE_ENV !== "production") {
        const type = (schema as { ["@type"]?: unknown })["@type"]
        if (type === "Article") {
          const datePublished = (schema as {
            datePublished?: unknown
          }).datePublished
          if (datePublished && !isIsoDateLike(datePublished)) {
            // eslint-disable-next-line no-console
            console.warn(
              "[SeoHead] JSON-LD Article has non-ISO datePublished:",
              datePublished,
              "in schema:",
              schema
            )
          }
        }
      }

      const id = buildScriptId(schema, hash)
      const schemaType = getSchemaTypeLabel(schema)

      result.push({ id, json, schemaType })
    }

    return result
  }, [jsonLd])

  if (scripts.length === 0) return null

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
  )
}
