// src/lib/i18n.ts
// БЕЗ server-only — чтобы Next.js не врал
import type { Dictionary } from '@/types/i18n'

export const languages = {
  en: 'English',
  ru: 'Русский',
  bg: 'Български',
  // остальные потом
} as const

export type Locale = keyof typeof languages
export const defaultLocale: Locale = 'en'
export const locales: Locale[] = Object.keys(languages) as Locale[]

// ВСЕ ЯЗЫКИ — ТУТ
const dictionaries = {
  en: () => import('@/dictionaries/en.json').then(m => m.default as Dictionary),
  ru: () => import('@/dictionaries/ru.json').then(m => m.default as Dictionary),
  bg: () => import('@/dictionaries/bg.json').then(m => m.default as Dictionary),
} as const

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const load = dictionaries[locale] ?? dictionaries.en
  return await load()
}