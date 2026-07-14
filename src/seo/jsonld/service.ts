// src/seo/jsonld/service.ts
import type { JSONLD, JSONValue } from "./types"
import { SEO_BASE } from "../config"

export interface ServiceReviewOptions {
  authorName: string;
  reviewRating: number;
  bestRating?: number;
  reviewBody?: string;
  datePublished?: string;
}

export interface ServiceAggregateRatingOptions {
  ratingValue: number | string;
  reviewCount: number | string;
  bestRating?: number | string;
}

export const buildServiceJsonLd = (params: {
  name: string;
  description: string;
  url: string;
  aggregateRating?: ServiceAggregateRatingOptions;
  reviews?: ServiceReviewOptions[];
}): JSONLD => {
  const base: JSONLD = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    provider: {
      "@type": "Organization",
      name: SEO_BASE.siteName,
      url: SEO_BASE.domain
    },
    url: params.url
  };

  if (params.aggregateRating) {
    base.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: params.aggregateRating.ratingValue.toString(),
      reviewCount: params.aggregateRating.reviewCount.toString(),
      bestRating: (params.aggregateRating.bestRating ?? 5).toString(),
    } as JSONValue;
  }

  if (params.reviews && params.reviews.length > 0) {
    base.review = params.reviews.map(review => {
      const reviewObj: Record<string, JSONValue> = {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: review.authorName,
        } as unknown as JSONValue,
        reviewRating: {
          "@type": "Rating",
          ratingValue: review.reviewRating.toString(),
          bestRating: (review.bestRating ?? 5).toString(),
        } as unknown as JSONValue,
      };

      if (review.reviewBody) {
        reviewObj.reviewBody = review.reviewBody;
      }
      
      if (review.datePublished) {
        reviewObj.datePublished = review.datePublished;
      }

      return reviewObj;
    }) as unknown as JSONValue;
  }

  return base;
};
