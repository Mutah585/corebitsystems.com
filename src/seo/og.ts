// src/seo/og.ts

/**
 * Generate a safe OG URL for dynamic OG images.
 */
export function buildOgImageURL({
  title,
  subtitle,
  accent = "#00E2E2",
}: {
  title: string;
  subtitle: string;
  accent?: string;
}) {
  const safeTitle = (title || "Corebit Systems").trim().slice(0, 90);
  const safeSubtitle = (subtitle || "").trim().slice(0, 180);

  const params = new URLSearchParams();

  if (safeTitle) params.set("title", safeTitle);
  if (safeSubtitle) params.set("subtitle", safeSubtitle);
  if (accent) params.set("accent", accent);

  return `/api/og?${params.toString()}`;
}
