// src/lib/i18n.ts
// БЕЗ server-only — это клиентский файл (можно использовать в layout)

export const languages = {
  en: 'English',
  ru: 'Русский',
  bg: 'Български',
  // добавляй позже: es: 'Español', de: 'Deutsch', ...
} as const

export type Locale = keyof typeof languages

export const defaultLocale: Locale = 'en'

// ПРАВИЛЬНО: без as const
export const locales: readonly Locale[] = Object.keys(languages) as readonly Locale[]