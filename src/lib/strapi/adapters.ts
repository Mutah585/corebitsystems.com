import type { StrapiPost } from './posts'
import type { BlogPostPreview } from '@/lib/blog/mockPosts'
import { type Locale, locales } from '@/lib/i18n'

function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

function extractPlainText(content: unknown): string {
  if (!Array.isArray(content)) return ''

  return content
    .map((block) => {
      if (
        typeof block === 'object' &&
        block !== null &&
        'children' in block &&
        Array.isArray((block as { children?: unknown[] }).children)
      ) {
        return (block as { children: { text?: string }[] }).children
          .map((c) => c.text ?? '')
          .join(' ')
      }
      return ''
    })
    .join(' ')
}

export function mapStrapiPostToPreview(
  post: StrapiPost,
  locale: Locale
): BlogPostPreview {
  // 🔒 1. localeData — ВСЕГДА полный объект
  const localeData: BlogPostPreview['localeData'] = {
    en: {
      title: '',
      description: '',
      contentHtml: '',
    },
    ru: {
      title: '',
      description: '',
      contentHtml: '',
    },
    bg: {
      title: '',
      description: '',
      contentHtml: '',
    },
  }

  // заполняем активную локаль
  localeData[locale] = {
    title: post.title,
    description: post.excerpt,
    contentHtml: '', // ⬅ пока пусто, позже подключим HTML
  }

  const plainText = extractPlainText(post.content)

  return {
    slug: post.slug,
    date: post.publishedAt,

    // 🔒 2. category ВСЕГДА string
    category: post.category?.slug ?? 'uncategorized',

    // 🔒 3. tags ВСЕГДА массив строк
    tags: post.tags?.map((t) => t.slug) ?? [],

    // 🔒 4. readingTimeMinutes ОБЯЗАТЕЛЬНО
    readingTimeMinutes: estimateReadingTime(plainText),

    localeData,
  }
}
