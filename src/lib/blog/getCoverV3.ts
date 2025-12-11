import { fallbackGradients } from "@/components/blog/fallbackGradients";

export interface MockPost {
  manualCover?: string | null;
  coverImage?: string | null;
  coverOg?: string | null;
  category?: string | null;
}

export interface StrapiPost {
  attributes: {
    cover?: { data?: { attributes?: { url: string } } };
    ogImage?: { data?: { attributes?: { url: string } } };
    category?: string;
  };
}

export type UniversalPost = MockPost | StrapiPost;

export interface CoverResult {
  type: "image" | "gradient";
  value: string;
}

/** TYPE GUARD — вот он решает всю проблему */
function isStrapiPost(post: UniversalPost): post is StrapiPost {
  return "attributes" in post && typeof post.attributes === "object";
}

/** Универсальная функция — строго, без any */
export function getCoverV3(post: UniversalPost): CoverResult {
  // mock: ручная обложка
  if ("manualCover" in post && post.manualCover) {
    return { type: "image", value: post.manualCover };
  }

  // mock: обычная coverImage
  if ("coverImage" in post && post.coverImage) {
    return { type: "image", value: post.coverImage };
  }

  // mock: OG
  if ("coverOg" in post && post.coverOg) {
    return { type: "image", value: post.coverOg };
  }

  // strapi: cover / ogImage
  if (isStrapiPost(post)) {
    const strapiCover =
      post.attributes.cover?.data?.attributes?.url ??
      post.attributes.ogImage?.data?.attributes?.url;

    if (strapiCover) {
      return { type: "image", value: strapiCover };
    }

    const strapiCategory = post.attributes.category;
    if (strapiCategory) {
      const gradient =
        fallbackGradients[strapiCategory.toLowerCase()] ??
        fallbackGradients.default;

      return { type: "gradient", value: gradient };
    }
  }

  // fallback category (mockPosts)
  const category = ("category" in post && post.category) || "default";
  const gradient =
    fallbackGradients[category.toLowerCase()] ||
    fallbackGradients.default;

  return { type: "gradient", value: gradient };
}
