export interface StrapiServiceSeo {
  h1?: string
  intro?: string
  problems?: string[] | null
  process?: string[] | null

  useCases?: {
    title?: string | null
    description?: string | null
  }[] | null

  outcomes?: string[] | null
  whyChoose?: string[] | null

  faq?: {
    question?: string | null
    answer?: string | null
  }[] | null

  cta?: string | null
}
