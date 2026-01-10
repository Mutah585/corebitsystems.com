// src/types/strapi-about.ts
export interface StrapiAboutPage {
  title?: string;
  intro?: string;

  principlesTitle?: string;
  principlesItems?: { value?: string }[];

  approachTitle?: string;
  approachText?: string;

  servicesTitle?: string;
  servicesText?: string;

  engineeringTitle?: string;
  engineeringText?: string;

  partnershipTitle?: string;
  partnershipText?: string;

  globalTitle?: string;
  globalText?: string;

  whyUsTitle?: string;
  whyUsItems?: { value?: string }[];

  ctaTitle?: string;
  ctaText?: string;
}
