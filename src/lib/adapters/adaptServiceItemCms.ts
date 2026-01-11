// src/lib/adapters/adaptServiceItemCms.ts
import type {
  CmsServiceItem,
  CmsTextItem,
} from "@/types/service-item";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

function normalizeTextItems(
  items?: CmsTextItem[] | null
): string[] | undefined {
  if (!items) return undefined;

  const values = items
    .map((i) => i.value?.trim())
    .filter((v): v is string => Boolean(v));

  return values.length > 0 ? values : undefined;
}

/* --------------------------------------------------------
 * Types — CMS override contract (presentation only)
 * ------------------------------------------------------ */

export type ServiceItemCmsOverride = {
  h1?: string;
  intro?: string;

  problems?: string[];
  process?: string[];
  outcomes?: string[];
  whyChoose?: string[];

  useCases?: {
    title: string;
    description: string;
  }[];

  faq?: {
    question: string;
    answer: string;
  }[];
};

/* --------------------------------------------------------
 * Adapter — Strapi v5 (FLAT)
 * ------------------------------------------------------ */

export function adaptServiceItemCms(
  cms: CmsServiceItem | null
): ServiceItemCmsOverride | null {
  if (!cms) return null;

  return {
    h1: cms.h1 ?? undefined,
    intro: cms.intro ?? undefined,

    problems: normalizeTextItems(cms.problems),
    process: normalizeTextItems(cms.process),
    outcomes: normalizeTextItems(cms.outcomes),
    whyChoose: normalizeTextItems(cms.whyChoose),

    useCases:
      cms.useCases && cms.useCases.length > 0
        ? cms.useCases.map((u) => ({
            title: (u.title ?? "").trim(),
            description: (u.description ?? "").trim(),
          }))
        : undefined,

    faq:
      cms.faq && cms.faq.length > 0
        ? cms.faq.map((f) => ({
            question: (f.question ?? "").trim(),
            answer: (f.answer ?? "").trim(),
          }))
        : undefined,
  };
}
