// seo/sitemap/extensions.ts
import type { UiLink } from './types'

export type CmsNodeLoader = (lang: string) => Promise<UiLink[]>