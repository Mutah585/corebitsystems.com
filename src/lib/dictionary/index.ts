// src/lib/dictionary/index.ts
import type { SitemapDict } from './type'

export async function getDictionary(lang: string): Promise<SitemapDict> {
  const dict = await import(`@/dictionaries/${lang}.json`).then(m => m.default)
  return dict as SitemapDict
}
