// src/lib/dictionary.ts
import 'server-only';
import type { Locale } from './i18n';

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
  bg: () => import('@/dictionaries/bg.json').then((m) => m.default),
  ru: () => import('@/dictionaries/ru.json').then((m) => m.default),
  es: () => import('@/dictionaries/es.json').then((m) => m.default),
  de: () => import('@/dictionaries/de.json').then((m) => m.default),
  fr: () => import('@/dictionaries/fr.json').then((m) => m.default),
  pt: () => import('@/dictionaries/pt.json').then((m) => m.default),
  sr: () => import('@/dictionaries/sr.json').then((m) => m.default),
  me: () => import('@/dictionaries/me.json').then((m) => m.default),
  hr: () => import('@/dictionaries/hr.json').then((m) => m.default),
  sl: () => import('@/dictionaries/sl.json').then((m) => m.default),
  pl: () => import('@/dictionaries/pl.json').then((m) => m.default),
  it: () => import('@/dictionaries/it.json').then((m) => m.default),
  nl: () => import('@/dictionaries/nl.json').then((m) => m.default),
  zh: () => import('@/dictionaries/zh.json').then((m) => m.default),
  ja: () => import('@/dictionaries/ja.json').then((m) => m.default),
  ko: () => import('@/dictionaries/ko.json').then((m) => m.default),
  ar: () => import('@/dictionaries/ar.json').then((m) => m.default),
  tr: () => import('@/dictionaries/tr.json').then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => {
  const load = dictionaries[locale] ?? dictionaries.en;
  return load();
};