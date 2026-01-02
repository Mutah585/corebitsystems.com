// src/seo/jsonld/faq.ts
import type { ServicesFaqItem } from "@/types/i18n";
import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
type FaqJsonLd = {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  inLanguage?: Locale;
  url?: string;
  mainEntity: {
    "@type": "Question";
    name: string;
    acceptedAnswer: {
      "@type": "Answer";
      text: string;
    };
  }[];
};

/* --------------------------------------------------------
 * Builder
 * ------------------------------------------------------ */
interface BuildFaqJsonLdOptions {
  faq?: ServicesFaqItem[];
  locale?: Locale;
  url?: string;
}

export function buildFaqJsonLd({
  faq,
  locale,
  url,
}: BuildFaqJsonLdOptions): FaqJsonLd | null {
  if (!faq || faq.length === 0) return null;

  const mainEntity = faq
    .filter(
      (item) =>
        item.question.trim().length > 0 &&
        item.answer.trim().length > 0
    )
    .map((item) => ({
      "@type": "Question" as const,
      name: item.question.trim(),
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.answer.trim(),
      },
    }));

  if (mainEntity.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(locale && { inLanguage: locale }),
    ...(url && { url }),
    mainEntity,
  };
}
