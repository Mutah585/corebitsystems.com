// src/seo/og.ts
import { SEO_BASE } from "./config";

export function buildOgImageURL({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const url = new URL(`${SEO_BASE.domain}/api/og`);
  url.searchParams.set("title", title);
  if (subtitle) url.searchParams.set("subtitle", subtitle);
  return url.toString();
}
