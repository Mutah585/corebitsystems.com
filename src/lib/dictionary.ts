// src/lib/dictionary.ts
import "server-only";

import type { Locale } from "./i18n";
import type { Dictionary } from "@/types/i18n";

// Универсальный тип для загрузчиков словарей
type DictionaryLoader = () => Promise<Dictionary>;

// Список всех словарей — только те, что реально существуют сейчас
const dictionaries: Record<Locale, DictionaryLoader> = {
  en: () =>
    import("@/dictionaries/en.json").then(
      (mod) => mod.default as Dictionary
    ),

  ru: () =>
    import("@/dictionaries/ru.json").then(
      (mod) => mod.default as Dictionary
    ),

  bg: () =>
    import("@/dictionaries/bg.json").then(
      (mod) => mod.default as Dictionary
    ),
};

// Главная функция загрузки словаря
export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const loader = dictionaries[locale] ?? dictionaries.en;
  return loader();
};
