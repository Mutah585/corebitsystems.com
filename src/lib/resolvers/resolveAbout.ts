import type { StrapiAboutPage } from "@/types/strapi-about";
import type { Dictionary } from "@/types/i18n";

/* -------------------------------------------------------- */
/* Helpers */
function mapTextItems(items?: { value?: string }[]): string[] | undefined {
  const mapped = items
    ?.map((i) => i.value)
    .filter((v): v is string => Boolean(v));

  return mapped && mapped.length > 0 ? mapped : undefined;
}

/* -------------------------------------------------------- */
/* Resolver */
export function resolveAbout(
  cms: StrapiAboutPage | null,
  dict: Dictionary["about"]
): Dictionary["about"] {
  return {
    title: cms?.title ?? dict.title,
    intro: cms?.intro ?? dict.intro,

    sections: {
      principles: dict.sections.principles && {
        title: cms?.principlesTitle ?? dict.sections.principles.title,
        items:
          mapTextItems(cms?.principlesItems) ??
          dict.sections.principles.items,
      },

      approach: {
        title: cms?.approachTitle ?? dict.sections.approach.title,
        text: cms?.approachText ?? dict.sections.approach.text,
      },

      services: {
        title: cms?.servicesTitle ?? dict.sections.services.title,
        text: cms?.servicesText ?? dict.sections.services.text,
      },

      engineering: {
        title: cms?.engineeringTitle ?? dict.sections.engineering.title,
        text: cms?.engineeringText ?? dict.sections.engineering.text,
      },

      partnership: {
        title: cms?.partnershipTitle ?? dict.sections.partnership.title,
        text: cms?.partnershipText ?? dict.sections.partnership.text,
      },

      global: {
        title: cms?.globalTitle ?? dict.sections.global.title,
        text: cms?.globalText ?? dict.sections.global.text,
      },

      whyUs: {
        title: cms?.whyUsTitle ?? dict.sections.whyUs.title,
        items:
          mapTextItems(cms?.whyUsItems) ??
          dict.sections.whyUs.items,
      },

      cta: {
        title: cms?.ctaTitle ?? dict.sections.cta.title,
        text: cms?.ctaText ?? dict.sections.cta.text,
      },
    },
  };
}
