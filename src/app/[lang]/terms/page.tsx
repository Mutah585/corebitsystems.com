// src/app/[lang]/terms/page.tsx
import { StructuredData } from "@/seo/StructuredData"
import { buildAllJsonLd } from "@/seo/jsonld/all"
import { getDictionary } from "@/lib/dictionary"
import type { Metadata } from "next"
import type { TermsSection } from "@/lib/dictionary/type"

const locales = ["en", "ru", "bg"] as const
type Locale = typeof locales[number]

function normalizeLocale(raw: string): Locale {
  return locales.includes(raw as Locale) ? (raw as Locale) : "en"
}

// --------------------------------------------------------
// Metadata
// --------------------------------------------------------
interface MetadataProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { lang } = await params
  const normalizedLang = normalizeLocale(lang)
  const dict = await getDictionary(normalizedLang)

  return {
    title: dict.terms.title,
    description: dict.terms.description,
    metadataBase: new URL("https://corebitsystems.com"),
  }
}

// --------------------------------------------------------
// Page
// --------------------------------------------------------
interface PageProps {
  params: Promise<{ lang: string }>
}

export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params
  const normalizedLang = normalizeLocale(lang)
  const dict = await getDictionary(normalizedLang)

  const localeForDate =
    normalizedLang === "bg" ? "bg-BG" : normalizedLang === "ru" ? "ru-RU" : "en-GB"

  const lastUpdated = new Date().toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const sections = Object.values(dict.terms.sections) as TermsSection[]

  // --------------------------------------------------------
  // JSON-LD (structured data)
  // --------------------------------------------------------
  const jsonLd = buildAllJsonLd({
    includeOrganization: true,
    includeWebsite: false,
    breadcrumbs: [
      { name: dict.nav.home, url: `/${normalizedLang}` },
      { name: dict.nav.terms ?? dict.terms.title, url: `/${normalizedLang}/terms` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        name: dict.terms.title,
        description: dict.terms.description,
        dateModified: new Date().toISOString(),
      },
    },
  })

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.terms.title}
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
                {section.title}
              </h2>

              {"text" in section && <p>{section.text}</p>}

              {"list" in section && (
                <ul className="list-disc list-inside space-y-2">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.terms.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  )
}
