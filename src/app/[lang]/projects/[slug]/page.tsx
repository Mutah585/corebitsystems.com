// src/app/[lang]/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import Image from "next/image";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import Breadcrumbs from "@/components/Breadcrumbs";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE, getCanonical } from "@/seo/config";

import { fetchProjectBySlug, fetchProjects } from "@/lib/strapi/projects";
import { sanitizeHtml } from "@/lib/security/sanitizeHtml";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);

  const project = await fetchProjectBySlug(slug, locale);
  if (!project) return {};

  return generateSeo({
    lang: locale,
    path: `/${locale}/projects/${project.slug}`,
    title: project.title,
    description: project.excerpt,
    ogAccent: "projects",
    ogTag: project.title,
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ProjectPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);

  const [dict, project, allProjects] = await Promise.all([
    getDictionary(locale),
    fetchProjectBySlug(slug, locale),
    fetchProjects(locale),
  ]);

  if (!project) notFound();

  const relativePath = `/${locale}/projects/${project.slug}`;
  const pageUrl = getCanonical(relativePath);

  /* --------------------------------------------------------
   * Cover guard
   * ------------------------------------------------------ */
  const coverSrc =
    typeof project.cover === "string" && project.cover.trim().length > 0
      ? project.cover
      : null;

  /* --------------------------------------------------------
   * Breadcrumbs
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs
  .filter((c) => c.href) // ⬅️ ВАЖНО
  .map((c) => ({
    name: c.label,
    url: getCanonical(c.href!),
  }));

  const uiCrumbs = rawCrumbs.map((c) => ({
  label: c.label,
  ...(c.href ? { href: c.href } : {}),
}));

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: project.title,
        url: pageUrl,
        description: project.excerpt,
        dateModified: project.updatedAt ?? new Date().toISOString(),
        inLanguage: locale,
        availableLanguage: [...locales],
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
      },
    },
  });

  /* --------------------------------------------------------
   * Prev / Next
   * ------------------------------------------------------ */
  const index = allProjects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? allProjects[index - 1] : null;
  const next =
    index >= 0 && index < allProjects.length - 1
      ? allProjects[index + 1]
      : null;

  const safeContent = project.content
    ? await sanitizeHtml(project.content)
    : null;

  return (
    <main className="min-h-screen text-corebit-light pt-24 pb-20">
      <StructuredData jsonLd={jsonLd} />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <Breadcrumbs crumbs={uiCrumbs} />
      </div>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        {coverSrc && (
          <div className="relative aspect-[16/9] rounded-[32px] overflow-hidden mb-10">
            <Image
              src={coverSrc}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>
        )}

        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          {project.title}
        </h1>

        <p className="mt-6 text-lg text-white/85 max-w-3xl leading-relaxed">
          {project.excerpt}
        </p>
      </section>

      {/* CONTENT */}
      {safeContent && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-white/5 border border-white/10 p-6 sm:p-10">
            <article
              className="
    prose prose-invert max-w-none text-white
    text-left md:text-justify

    [&_p]:leading-relaxed
    [&_p]:my-6

    [&_p]:[text-indent:0]
    md:[&_p]:[text-indent:1.5em]
    md:[&_p:first-of-type]:[text-indent:0]

    [&_a]:text-[#00C2C2]
    [&_strong]:text-white
    [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white
  "
              dangerouslySetInnerHTML={{ __html: safeContent }}
            />
          </div>
        </section>
      )}

      {/* RESULTS */}
      {project.results && project.results.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <h2 className="text-sm uppercase tracking-[0.22em] text-white/55 mb-6">
            Results
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {project.results.map((r) => (
              <div
                key={r.label}
                className="rounded-[24px] bg-white/5 border border-white/10 p-6"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-white/55">
                  {r.label}
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  {r.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PREV / NEXT */}
      {(prev || next) && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="grid sm:grid-cols-2 gap-6">
            {prev && (
              <a
                href={`/${locale}/projects/${prev.slug}`}
                className="rounded-[24px] bg-white/5 border border-white/10 p-6 hover:border-[#00C2C2]/40 transition"
              >
                <p className="text-xs text-white/55 mb-2">Previous</p>
                <p className="text-lg font-medium text-white">{prev.title}</p>
              </a>
            )}

            {next && (
              <a
                href={`/${locale}/projects/${next.slug}`}
                className="rounded-[24px] bg-white/5 border border-white/10 p-6 hover:border-[#00C2C2]/40 transition text-right"
              >
                <p className="text-xs text-white/55 mb-2">Next</p>
                <p className="text-lg font-medium text-white">{next.title}</p>
              </a>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
