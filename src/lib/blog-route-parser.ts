// src/lib/blog-route-parser.ts
import type { BlogRoute } from "./blog-routes";

export function parseBlogRoute(
  parts: string[],
  options?: {
    blogPostTitle?: string;
    blogCategoryTitle?: string;
    blogTagTitle?: string;
  }
): BlogRoute {
  const [, , second, third, fourth] = parts;

  if (!second) return { kind: "index" };

  switch (second) {
    case "tags":
      return { kind: "tags" };

    case "tag":
      if (!third) throw new Error("Tag slug missing");
      return { kind: "tag", slug: third };

    case "categories":
      return { kind: "categories" };

    case "category":
      if (!third) throw new Error("Category slug missing");
      return { kind: "category", slug: third };

    case "archive":
      if (!third) return { kind: "archive" };
      if (!fourth) return { kind: "archiveYear", year: third };
      return { kind: "archiveMonth", year: third, month: fourth };

    default:
      if (options?.blogPostTitle) {
        return { kind: "post", title: options.blogPostTitle };
      }
      throw new Error(`Unknown blog route: ${second}`);
  }
}
