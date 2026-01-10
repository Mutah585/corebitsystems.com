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

export type CmsServiceItem = {
  id: number;
  attributes: {
    slug: string;
    serviceSlug: string;

    h1?: string | null;
    intro?: string | null;

    problems?: CmsTextItem[];
    process?: CmsTextItem[];
    outcomes?: CmsTextItem[];
    whyChoose?: CmsTextItem[];

    useCases?: CmsUseCase[];
    faq?: CmsFaqItem[];
  };
};
