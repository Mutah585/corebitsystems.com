// src/app/[lang]/projects/page.tsx
import Projects from '@/components/Projects'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale as AppLocale } from '@/lib/i18n'

interface PageProps {
  params: Promise<{ lang: string }>
}

function getLocale(lang: string): AppLocale {
  return locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
}

export default async function ProjectsPage({ params }: PageProps) {
  const { lang } = await params
  const validatedLang = getLocale(lang)
  const dict = await getDictionary(validatedLang)

  // Передаём в компонент Projects только секцию словаря "projects"
  return <Projects t={dict.projects} />
}