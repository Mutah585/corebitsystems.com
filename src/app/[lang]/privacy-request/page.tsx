// src/app/[lang]/privacy-request/page.tsx
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { obfuscateEmail } from "@/lib/obfuscateEmail";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import Breadcrumbs from "@/components/Breadcrumbs";

import { PrivacyRequestForm } from "./PrivacyRequestForm";

/* -------------------------------------------------------- */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* -------------------------------------------------------- */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params; // ✅ всегда await
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/privacy-request`,
    title: dict.privacyRequest.title,
    description: dict.privacyRequest.description,
  });
}

/* -------------------------------------------------------- */
export default async function PrivacyRequestPage({ params }: PageProps) {
  const { lang } = await params; // ✅ всегда await
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);
  const S = dict.privacyRequest.sections;

  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date().toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/privacy-request`;
  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;

  /* ---------------- Breadcrumbs ---------------- */
  const rawCrumbs = await buildBreadcrumbs(locale, pagePath, dict);

  // ✅ UI crumbs must match Breadcrumbs.tsx type: { label, href? }
  const crumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? pagePath,
  }));

  /* ---------------- JSON-LD ---------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: crumbs.map((c) => ({
      // ✅ JSON-LD expects name/url, keep conversion here only
      name: c.label,
      url: c.href ?? pagePath,
    })),
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.privacyRequest.title,
        description: dict.privacyRequest.description,
        url: pageUrl,
        inLanguage: locale,
        datePublished: SEO_BASE.privacyPublishedDate,
        dateModified: new Date().toISOString(),
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
      },
    },
  });

  return (
    <main
      className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12"
      data-testid="privacy-request-page"
    >
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumbs */}
        <Breadcrumbs crumbs={crumbs} className="mb-8" />

        <header className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-4">
            {dict.privacyRequest.title}
          </h1>
          <p className="text-[#cccccc]">{dict.privacyRequest.description}</p>
        </header>

        <div className="space-y-10 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <Section title={S.whoCanRequest.title} id="who-can-request">
            <p>{S.whoCanRequest.text}</p>
          </Section>

          <Section title={S.requestTypes.title} id="request-types">
            <ul className="list-disc list-inside space-y-2">
              {S.requestTypes.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={S.howToSubmit.title} id="how-to-submit">
            <p>{S.howToSubmit.text}</p>
          </Section>

          <Section title={S.responseTime.title} id="response-time">
            <p>{S.responseTime.text}</p>
          </Section>

          <Section
            title={S.identityVerification.title}
            id="identity-verification"
          >
            <p>{S.identityVerification.text}</p>
          </Section>

          <Section title={S.contact.title} id="contact">
            <p>
              {S.contact.text}{" "}
              <span className="text-[#00C2C2] font-medium whitespace-nowrap">
                {obfuscateEmail(SEO_BASE.contacts.email)}
              </span>
            </p>
          </Section>
        </div>

        {/* Privacy Request Form */}
        <div className="mt-14">
          <PrivacyRequestForm dict={dict.privacyRequest} locale={locale} />
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {S.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}

/* -------------------------------------------------------- */
function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="space-y-4 scroll-mt-24">
      <h2 className="text-[#00C2C2] text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
