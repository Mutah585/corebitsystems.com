// src/lib/adapters/serviceSeo.ts
import type {
  StrapiServiceSeo,
  StrapiTextItem,
  StrapiUseCase,
  StrapiFaqItem,
} from "@/lib/strapi/types/service-seo";

/* =========================================================
 * UI type — ожидается страницей /services/[slug]
 * ======================================================= */
export interface ServiceSeo {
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

  cta?: string;
}

/* =========================================================
 * Helpers
 * ======================================================= */
function normalizeTextItems(
  items?: StrapiTextItem[] | null
): string[] | undefined {
  if (!items) return undefined;

  const values = items
    .map((i) => i.value?.trim())
    .filter((v): v is string => Boolean(v));

  return values.length > 0 ? values : undefined;
}

function normalizeArray<T>(arr?: T[] | null): T[] | undefined {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  return arr;
}

/* =========================================================
 * Adapter: Strapi → UI
 * ======================================================= */
export function adaptServiceSeo(
  raw: StrapiServiceSeo
): ServiceSeo {
  const a = raw.attributes;

  return {
    h1: a.h1 ?? undefined,
    intro: a.intro ?? undefined,

    problems: normalizeTextItems(a.problems),
    process: normalizeTextItems(a.process),
    outcomes: normalizeTextItems(a.outcomes),
    whyChoose: normalizeTextItems(a.whyChoose),

    useCases: normalizeArray(
      a.useCases?.map((uc: StrapiUseCase) => ({
        title: uc.title ?? "",
        description: uc.description ?? "",
      }))
    ),

    faq: normalizeArray(
      a.faq?.map((f: StrapiFaqItem) => ({
        question: f.question ?? "",
        answer: f.answer ?? "",
      }))
    ),

    cta: a.cta ?? undefined,
  };
}

/* =========================================================
 * Resolver: CMS ⊕ Dictionary
 * ======================================================= */
export function resolveServiceSeo(
  cms: ServiceSeo | null,
  dict: ServiceSeo | undefined
): ServiceSeo | undefined {
  if (!cms && !dict) return undefined;
  if (!cms) return dict;
  if (!dict) return cms;

  return {
    h1: cms.h1 ?? dict.h1,
    intro: cms.intro ?? dict.intro,

    problems: cms.problems ?? dict.problems,
    process: cms.process ?? dict.process,
    outcomes: cms.outcomes ?? dict.outcomes,
    whyChoose: cms.whyChoose ?? dict.whyChoose,

    useCases: cms.useCases ?? dict.useCases,
    faq: cms.faq ?? dict.faq,
    cta: cms.cta ?? dict.cta,
  };
}
