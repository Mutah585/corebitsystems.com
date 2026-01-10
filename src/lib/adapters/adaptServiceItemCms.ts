import type {
  CmsServiceItem,
  CmsTextItem,
} from "@/types/service-item";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

function normalizeTextItems(
  items?: CmsTextItem[]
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
 * Adapter
 * ------------------------------------------------------ */

export function adaptServiceItemCms(
  cms: CmsServiceItem | null
): ServiceItemCmsOverride | null {
  if (!cms) return null;

  const a = cms.attributes;

  return {
    h1: a.h1 ?? undefined,
    intro: a.intro ?? undefined,

    problems: normalizeTextItems(a.problems),
    process: normalizeTextItems(a.process),
    outcomes: normalizeTextItems(a.outcomes),
    whyChoose: normalizeTextItems(a.whyChoose),

    useCases:
      a.useCases && a.useCases.length > 0
        ? a.useCases.map((u) => ({
            title: u.title ?? "",
            description: u.description ?? "",
          }))
        : undefined,

    faq:
      a.faq && a.faq.length > 0
        ? a.faq.map((f) => ({
            question: f.question ?? "",
            answer: f.answer ?? "",
          }))
        : undefined,
  };
}
