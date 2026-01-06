// src/lib/blog-routes.ts
export type BlogRoute =
  | { kind: "index" }
  | { kind: "tags" }
  | { kind: "tag"; slug: string }
  | { kind: "categories" }
  | { kind: "category"; slug: string }
  | { kind: "archive" }
  | { kind: "archiveYear"; year: string }
  | { kind: "archiveMonth"; year: string; month: string }
  | { kind: "post"; title: string };

export function assertNever(x: never): never {
  throw new Error(`Unhandled blog route: ${JSON.stringify(x)}`);
}
