// src/lib/i18n.ts
// i18n configuration for the entire app

// Перечень доступных языков
export const languages = {
  en: "English",
  ru: "Русский",
  bg: "Български",
  // Готово для будущего расширения:
  // sr: "Srpski",
  // me: "Crnogorski",
  // mk: "Македонски",
  // es: "Español",
  // de: "Deutsch",
  // fr: "Français",
  // it: "Italiano",
} as const

// Тип: 'en' | 'ru' | 'bg' | ...
export type Locale = keyof typeof languages

// Дефолтный язык сайта
export const defaultLocale: Locale = "en"

// Список языков в виде массива: ['en', 'ru', 'bg']
export const locales: readonly Locale[] = Object.keys(languages) as Locale[]
