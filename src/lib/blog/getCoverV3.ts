// src/lib/blog/getCoverV3.ts
import { fallbackGradients } from "@/components/blog/fallbackGradients";
import type { CoverPost, CoverResult } from "./types";

/**
 * UI-only helper.
 * ❗ Работает ТОЛЬКО с нормализованным CoverPost
 * ❗ Не знает ничего про Strapi / mock / AI
 */
export function getCoverV3(post: CoverPost): CoverResult {
  if (post.manualCover) {
    return { type: "image", value: post.manualCover };
  }

  if (post.coverImage) {
    return { type: "image", value: post.coverImage };
  }

  if (post.coverOg) {
    return { type: "image", value: post.coverOg };
  }

  const category = post.category ?? "default";

  const gradient =
    fallbackGradients[category.toLowerCase()] ??
    fallbackGradients.default;

  return { type: "gradient", value: gradient };
}
