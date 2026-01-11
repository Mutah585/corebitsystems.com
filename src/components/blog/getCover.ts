import { fallbackGradients } from "@/components/blog/fallbackGradients";

type CoverSourcePost = {
  manualCover?: string | null;
  coverImage?: string | null;
  coverOg?: string | null;
  category?: string | null;
};

export function getCoverV3(post: CoverSourcePost) {
  // 1 — ручная обложка
  if (post.manualCover) {
    return { type: "image", value: post.manualCover };
  }

  // 2 — coverImage (например Strapi позже)
  if (post.coverImage) {
    return { type: "image", value: post.coverImage };
  }

  // 3 — OG (пока пропускаем для карточек)
  if (post.coverOg) {
    return { type: "image", value: post.coverOg };
  }

  // 4 — CSS fallback gradient
  const category = post.category?.toLowerCase() ?? "default";

  const gradient =
    fallbackGradients[category] || fallbackGradients.default;

  return { type: "gradient", value: gradient };
}
