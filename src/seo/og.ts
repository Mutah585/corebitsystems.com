// src/seo/og.ts

/**
 * Generate a safe OG URL for dynamic OG images.
 * This prevents broken URLs, encoding issues, or too-long params.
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
  const safeTitle = (title ?? "Corebit Systems").trim().slice(0, 80);
  const safeSubtitle = (subtitle ?? "Premium Web Development").trim().slice(0, 160);

  const params = new URLSearchParams({
    title: safeTitle,
    subtitle: safeSubtitle,
    accent,
  });

  return `/api/og?${params.toString()}`;
}
