// src/seo/sitemap/types.ts
export interface UiLink {
  name: string
  url: string
  children?: UiLink[]
}