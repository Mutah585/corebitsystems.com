// src/lib/i18n.ts
export const languages = {
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português (BR)',
  bg: 'Български',
  ru: 'Русский',
  sr: 'Српски',
  me: 'Црногорски',
  hr: 'Hrvatski',
  sl: 'Slovenščina',
  pl: 'Polski',
  it: 'Italiano',
  nl: 'Nederlands',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
  ar: 'العربية',
  tr: 'Türkçe',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = Object.keys(languages) as Locale[];