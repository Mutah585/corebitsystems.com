// src/lib/strapi/types/service-seo.ts

export type StrapiTextItem = {
  value?: string | null;
};

export type StrapiUseCase = {
  title?: string | null;
  description?: string | null;
};

export type StrapiFaqItem = {
  question?: string | null;
  answer?: string | null;
};

/**
 * Strapi v5 entity shape
 */
export interface StrapiServiceSeo {
  id: number;
  attributes: {
    slug: string;

    h1?: string | null;
    intro?: string | null;

    problems?: StrapiTextItem[];
    process?: StrapiTextItem[];
    outcomes?: StrapiTextItem[];
    whyChoose?: StrapiTextItem[];

    useCases?: StrapiUseCase[];
    faq?: StrapiFaqItem[];

    cta?: string | null;
  };
}
