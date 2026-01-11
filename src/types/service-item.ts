// src/types/service-item.ts

/* --------------------------------------------------------
 * Shared CMS primitives
 * ------------------------------------------------------ */

export type CmsTextItem = {
  value?: string | null;
};

export type CmsUseCase = {
  title?: string | null;
  description?: string | null;
};

export type CmsFaqItem = {
  question?: string | null;
  answer?: string | null;
};

/* --------------------------------------------------------
 * Service Item — Strapi v5 (FLAT)
 * ------------------------------------------------------ */

export type CmsServiceItem = {
  id: number;
  documentId?: string;

  slug: string;
  serviceSlug: string;
  locale: string;

  h1?: string | null;
  intro?: string | null;

  problems?: CmsTextItem[] | null;
  process?: CmsTextItem[] | null;
  outcomes?: CmsTextItem[] | null;
  whyChoose?: CmsTextItem[] | null;

  useCases?: CmsUseCase[] | null;
  faq?: CmsFaqItem[] | null;

  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
};
