# 🚀 Corebit Systems — SEO & OG Engine (V8)  
Premium Web · Mobile · AI Development Infrastructure

---

![Corebit Banner](https://corebitsystems.com/og/corebit-default.png)

## 🖤 About This Repository

This repository contains the **Corebit Systems Unified SEO Architecture** — a modern, strongly‑typed, AI‑augmented engine that powers:

- Automated metadata generation (V8)
- Dynamic OpenGraph generation (V7)
- Full JSON-LD stack (Organization, Website, Breadcrumbs, Service, Product, Article…)
- AI subtitle creation & NLP-based tone adaptation (V8)
- Multilingual SEO (EN / RU / BG)
- Stable canonical URLs & hreflang logic
- Jest-tested infrastructure

---

# 📦 Features

### ✅ Centralized SEO system  
Everything is controlled from **`src/seo/config.ts`** — domain, languages, robots, OG defaults, brand identity.

### 🎨 OpenGraph Engine V7  
- Dynamic accent color per section  
- Localized AI subtitle  
- Premium glowing Corebit style  
- Automatic fallback logic  
- 1200×630 export quality

### 🧠 Subtitle Engine V8  
- Multi-language NLP  
- Tone profiles: `luxury | minimal | techPremium | corporate | human`  
- Industry profiles: IT / SaaS / E‑commerce / Fintech  
- CTA auto-generator  
- Soft rewriting (brand-consistent phrasing)  
- Sentence extraction, keyword ranking, fallback logic

### 🧩 JSON‑LD Framework  
- Deduplication engine  
- Validation + warnings in dev mode  
- Stable script IDs  
- Builders for all schema types  
- Fully typed

### 🌍 Multilingual SEO  
- Canonical normalization  
- Hreflang auto-generation  
- Per‑language OG accents  
- AI-powered subtitle translation

---

# 🔧 Folder Structure

```
src/seo/
│
├── config.ts               # Base configuration (domain, languages, robots, OG)
├── generateSeo.ts          # Metadata generator (V8)
├── SeoHead.tsx             # JSON-LD renderer (validation + dedupe)
│
├── subtitle.ts             # AI Subtitle Engine (V8)
├── og.ts                   # OpenGraph builder (V7)
│
├── ai/
│   └── translate.ts        # Localized subtitle translator
│
├── jsonld/
│   ├── types.ts
│   ├── organization.ts
│   ├── website.ts
│   ├── breadcrumb.ts
│   ├── service.ts
│   ├── product.ts
│   ├── article.ts
│   └── all.ts              # buildAllJsonLd (merging logic)
│
└── tests/                  # Jest test suite
```

---

# ⚙️ generateSeo() — Metadata Engine (V8)

## Example

```ts
export const metadata = generateSeo({
  lang: locale,
  path: `/${locale}/services/web-development`,
  title: dict.services.serviceTitles.web,
  description: dict.services.serviceDescriptions.web
});
```

### Automatically handles:

- Title formatting (`"Service | Corebit Systems"`)
- AI subtitle generation (V8)
- OG Image (V7)
- Canonical URL
- Hreflang tags
- Twitter tags
- Icons & manifest
- Robots
- Adds debug headers:

```
corebit:lang
corebit:path
corebit:og_accent
```

---

# 🧱 JSON‑LD Engine

## Example

```tsx
const jsonLd = buildAllJsonLd({
  breadcrumbs: [
    { name: dict.nav.home, url: `/${locale}` },
    { name: dict.nav.services, url: `/${locale}/services` },
    { name: serviceTitle, url: pageUrl },
  ],
  specific: {
    kind: "Service",
    data: {
      name: serviceTitle,
      description: serviceDescription,
      url: pageUrl
    }
  }
});

return <SeoHead jsonLd={jsonLd} />;
```

### Features
- Organization / Website / BreadcrumbList / Specific Schema
- Automatic deduplication
- Structural validation
- Stable script IDs
- Prevents duplicated `<script>` in Next.js

---

# 🎨 OpenGraph Engine (V7)

## Example

```ts
const ogUrl = buildOgImageURL({
  title: baseTitle,
  subtitle: aiSubtitle,
  lang,
  accentKey
});
```

### Capabilities

- Accent selection by URL section
- AI-powered subtitle
- Multilingual support
- Corebit Premium Turquoise Glow styling
- 1200×630 high-quality export

---

# 🧠 AI Subtitle Engine (V8)

```ts
generateSmartSubtitle(title, description, {
  lang,
  tone,
  industry,
  includeCta
});
```

### NLP Features

- Sentence extraction
- Keyword ranking
- Stopword filtering per language
- Industry detection
- Automatic tone selection
- CTA generation
- Soft brand rewriting
- Trim + boundary control

---

# 🧪 Testing System

Covered by Jest:

- `normalizePath`
- `stripLangFromPath`
- `canonical`
- `hreflang edge cases`
- `OG builder`
- `JSON-LD validator`
- `Dedupe engine`
- `Integration snapshots`

Run:

```
npm test
```

Update snapshots:

```
npm test -u
```

---

# 🗺 Roadmap

- Add Serbian / Montenegrin / Spanish languages
- AI FAQ & HowTo schema generator
- AI Blog Semantic Topic Engine
- OG V8 (dynamic gradients + AI styling)

---

# 🖤 Corebit Systems  
### Premium Web · Mobile · SaaS · AI Engineering  
**We build what your clients use.**
