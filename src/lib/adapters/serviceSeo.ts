import type { StrapiServiceSeo } from "@/lib/strapi/types/service-seo"

/* =========================================================
 * UI type — то, что ожидает страница /services/[slug]
 * ======================================================= */
export interface ServiceSeo {
  h1?: string
  intro?: string
  problems?: string[]
  process?: string[]
  useCases?: {
    title: string
    description: string
  }[]
  outcomes?: string[]
  whyChoose?: string[]
  faq?: {
    question: string
    answer: string
  }[]
  cta?: string
}

/* =========================================================
 * Helpers
 * ======================================================= */
function normalizeArray<T>(arr?: T[] | null): T[] | undefined {
  if (!Array.isArray(arr) || arr.length === 0) return undefined
  return arr
}

/* =========================================================
 * Adapter: Strapi → UI
 * - НЕ делает fallback
 * - CMS = override-слой
 * ======================================================= */
export function adaptServiceSeo(
  raw: StrapiServiceSeo | null
): ServiceSeo | null {
  if (!raw) return null

  return {
    h1: raw.h1 ?? undefined,
    intro: raw.intro ?? undefined,

    problems: normalizeArray(raw.problems),
    process: normalizeArray(raw.process),

    useCases: normalizeArray(
      raw.useCases?.map((uc) => ({
        title: uc.title ?? "",
        description: uc.description ?? "",
      }))
    ),

    outcomes: normalizeArray(raw.outcomes),
    whyChoose: normalizeArray(raw.whyChoose),

    faq: normalizeArray(
      raw.faq?.map((f) => ({
        question: f.question ?? "",
        answer: f.answer ?? "",
      }))
    ),

    cta: raw.cta ?? undefined,
  }
}

/* =========================================================
 * Resolver: CMS ⊕ Dictionary
 * - CMS перекрывает ТОЛЬКО заполненные поля
 * - Dict = базовый слой
 * ======================================================= */
export function resolveServiceSeo(
  cms: ServiceSeo | null,
  dict: ServiceSeo | undefined
): ServiceSeo | undefined {
  if (!cms && !dict) return undefined
  if (!cms) return dict
  if (!dict) return cms

  return {
    h1: cms.h1 ?? dict.h1,
    intro: cms.intro ?? dict.intro,

    problems: cms.problems ?? dict.problems,
    process: cms.process ?? dict.process,
    useCases: cms.useCases ?? dict.useCases,
    outcomes: cms.outcomes ?? dict.outcomes,
    whyChoose: cms.whyChoose ?? dict.whyChoose,
    faq: cms.faq ?? dict.faq,
    cta: cms.cta ?? dict.cta,
  }
}
