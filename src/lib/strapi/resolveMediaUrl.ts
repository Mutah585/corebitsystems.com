// src/lib/strapi/resolveMediaUrl.ts

const RAW_STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_PUBLIC_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  "";

// Очищаем базовый URL от лишнего слэша в конце раз и навсегда
const STRAPI_BASE_URL = RAW_STRAPI_URL.replace(/\/$/, "");

export function resolveMediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/blog/covers/")) return url;

  // 1. Проверка на абсолютные URL, Data-URLs и Blob
  if (
    url.startsWith("http://") || 
    url.startsWith("https://") || 
    url.startsWith("data:") || 
    url.startsWith("blob:")
  ) {
    return url;
  }

  // 2. Обработка относительных путей Strapi
  if (url.startsWith("/")) {
    if (!STRAPI_BASE_URL) {
      // В разработке полезно видеть предупреждение, если забыли ENV
      if (process.env.NODE_ENV === "development") {
        console.warn("⚠️ resolveMediaUrl: URL is relative but STRAPI_URL is missing.");
      }
      return null;
    }
    
    // Гарантируем корректный путь без двойных слэшей
    return `${STRAPI_BASE_URL}${url}`;
  }

  // 3. Если пришел странный формат (не слэш и не протокол)
  return null;
}
