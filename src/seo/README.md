# Corebit Systems — SEO Architecture Documentation

This document fully describes the SEO system implemented in the project.

## Overview

A unified, centralized SEO architecture powers all metadata, canonical URLs, hreflang, JSON-LD, and validation. The system is modular, strongly typed, and fully covered by Jest tests.

## Structure

```
src/seo/
  ├── config.ts               # Base SEO config (domain, languages, robots, images)
  ├── generateSeo.ts          # Generates Next.js Metadata
  ├── SeoHead.tsx             # Renders JSON-LD with validation + deduplication
  ├── jsonld/
  │     ├── types.ts          # JSON-LD types
  │     ├── organization.ts   # Organization schema
  │     ├── website.ts        # Website schema
  │     ├── breadcrumb.ts     # Breadcrumb schema
  │     ├── service.ts        # Service schema
  │     ├── product.ts        # Product schema
  │     ├── article.ts        # Article schema
  │     └── all.ts            # buildAllJsonLd (dedup, merging)
  ├── __tests__/              # Full test suite
  │     ├── canonical.test.ts
  │     ├── normalizePath.test.ts
  │     ├── stripLangFromPath.test.ts
  │     ├── alternateLinks-edge.test.ts
  │     ├── deduplication.test.tsx
  │     ├── warnings.test.tsx
  │     ├── validation.test.tsx
  │     ├── script-id.test.tsx
  │     └── integration.test.tsx
```

## 1. config.ts — Base Configuration

Defines:

* domain
* languages (en/ru/bg)
* robots
* OG images
* social profiles
* normalization helpers (normalizePath, stripLangFromPath)
* canonical + alternate link generator

Everything in SEO depends on this file.

## 2. generateSeo.ts — Metadata Generator

Exports:

```ts
export const generateSeo(options): Metadata
```

Handles:

* title & description auto-formatting
* canonical
* OpenGraph
* Twitter
* robots
* icons
* alternate URLs with hreflang
* attaches custom keys for debugging

Used in Next.js layouts and pages.

## 3. SeoHead.tsx — JSON-LD Renderer

Purpose:

* render `<script type="application/ld+json">`
* validate schemas
* skip invalid schemas
* detect circular references
* deduplicate objects
* generate stable IDs
* warn only in development

## 4. JSON-LD Builders

Each builder returns a valid JSON-LD object:

* Organization
* Website
* BreadcrumbList
* Service
* Product
* Article

All builders follow strict typings.

## 5. buildAllJsonLd()

Combines:

* base Organization
* base Website
* breadcrumbs
* specific schema (service/product/article)
* deduplication

This is used to generate full JSON-LD stacks for pages.

## 6. Testing System

Every part of SEO has automated test coverage:

* canonical URL
* normalization
* language stripping
* alternate link generation
* validation warnings
* circular reference detection
* script ID generation
* integration snapshot (full JSON-LD output)

Snapshots are stable and regenerated only with `npm test -u`.

## 7. How to Use in Pages

Example:

```ts
import { generateSeo } from '@/seo/generateSeo'

export const metadata = generateSeo({
  lang: 'en',
  path: '/services/web-development',
  title: 'Web Development',
})
```

JSON-LD:

```tsx
import { SeoHead } from '@/seo/SeoHead'
import { buildAllJsonLd } from '@/seo/jsonld/all'

export default function Page() {
  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Web Development', url: '/services/web-development' },
    ],
    specific: {
      kind: 'service',
      data: {
        name: 'Web Development',
        description: 'Premium web development',
        url: '/services/web-development'
      }
    }
  })

  return <SeoHead jsonLd={jsonLd} />
}
```

## 8. Future Extensions

* Add Spanish, Serbian, Montenegrin languages
* Automatic OG image generator
* Rich Snippets for reviews, FAQ

## 9. Editing Guidelines

* Edit domain only in `config.ts`
* Never hardcode URLs in JSON-LD files
* Always run `npm test` after changes
