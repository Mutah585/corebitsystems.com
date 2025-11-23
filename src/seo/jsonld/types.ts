// src/seo/jsonld/types.ts

export const JSONLD_CONTEXT = "https://schema.org" as const;

export type CoreJsonLdType =
  | "Organization"
  | "WebSite"
  | "BreadcrumbList"
  | "Service"
  | "Product"
  | "Article";

// Разрешаем любые дополнительные типы Schema.org
export type JsonLdType = CoreJsonLdType | (string & {});

// 👇 Ключевое решение
// Вместо any → JSONValue (рекурсивный, безопасный)
export type JSONValue =
  | string
  | number
  | boolean
  | null
  | undefined // ← 🔥 добавляем!
  | JSONValue[]
  | { [key: string]: JSONValue };

export interface JSONLD {
  "@context": typeof JSONLD_CONTEXT;
  "@type": JsonLdType;
  [key: string]: JSONValue; // ← теперь ESLint счастлив 😊
}
