import type { Locale } from "@/lib/i18n";

/**
 * Router locales: en | ru | bg
 * Strapi locales: en | ru | bg-BG
 */
export function toStrapiLocale(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}