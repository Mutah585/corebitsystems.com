// src/lib/blog/mockPosts.ts
// Fully localized, stable, scalable blog generator for Corebit Systems

import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * TYPES
 * ------------------------------------------------------ */

export interface LocalizedContentV2 {
  title: string;
  description: string;
  contentHtml: string;
  seoSummary?: string;
}

export interface BlogPostPreview {
  slug: string;
  category: string;
  date: string;
  readingTimeMinutes: number;
  tags: string[];

  manualCover?: string;
  coverImage?: string;
  coverOg?: string;

  localeData: Record<Locale, LocalizedContentV2>;
}

export interface BlogPost extends BlogPostPreview {
  contentHtml: Record<Locale, string>;
}

/* --------------------------------------------------------
 * THEMES & CONFIG
 * ------------------------------------------------------ */

type CoreTheme =
  | "business"
  | "ai"
  | "design"
  | "seo"
  | "ecommerce"
  | "automation"
  | "devops";

interface AutoPostConfig {
  slug: string;
  category: string;
  theme: CoreTheme;
  tags: string[];
}

const THEMES: CoreTheme[] = [
  "business",
  "ai",
  "design",
  "seo",
  "ecommerce",
  "automation",
  "devops",
];

const CATEGORIES_BY_THEME: Record<CoreTheme, string> = {
  business: "Business",
  ai: "AI & Automation",
  design: "Design",
  seo: "SEO",
  ecommerce: "E-commerce",
  automation: "Automation",
  devops: "DevOps",
};

const TAGS_BY_THEME: Record<CoreTheme, string[]> = {
  business: ["business", "strategy", "growth"],
  ai: ["ai", "automation", "future"],
  design: ["design", "ui", "ux"],
  seo: ["seo", "ranking", "marketing"],
  ecommerce: ["ecommerce", "sales", "conversion"],
  automation: ["automation", "crm", "process"],
  devops: ["devops", "cloud", "scaling"],
};

/* --------------------------------------------------------
 * LOCALIZED SEO SUMMARY
 * ------------------------------------------------------ */

function generateSeoSummary(theme: CoreTheme, locale: Locale): string {
  const dict: Record<CoreTheme, Record<Locale, string>> = {
    business: {
      en: "Strategic insights for modern business growth.",
      ru: "Стратегические материалы о цифровом росте бизнеса.",
      bg: "Стратегически материали за дигитален растеж.",
    },
    ai: {
      en: "How AI reshapes operations and teams.",
      ru: "Как ИИ ускоряет процессы без увеличения штата.",
      bg: "Как ИИ ускорява бизнеса без по-големи екипи.",
    },
    design: {
      en: "Premium UI/UX principles for modern products.",
      ru: "Принципы премиального UI/UX и минимализма.",
      bg: "Премиум принципи за UI/UX и изчистен дизайн.",
    },
    seo: {
      en: "Modern SEO based on clarity and structure.",
      ru: "Современное SEO, сосредоточенное на структуре и намерении.",
      bg: "Модерно SEO, фокусирано върху структура и намерение.",
    },
    ecommerce: {
      en: "High-conversion e-commerce strategies.",
      ru: "Стратегии для создания конверсионных e-commerce систем.",
      bg: "Стратегии за конверсионни e-commerce системи.",
    },
    automation: {
      en: "Automation that turns chaos into systems.",
      ru: "Автоматизация, превращающая хаос в систему.",
      bg: "Автоматизация, която превръща хаоса в процес.",
    },
    devops: {
      en: "DevOps fundamentals for scalable teams.",
      ru: "Фундамент DevOps для стабильного роста.",
      bg: "DevOps основи за стабилен растеж.",
    },
  };

  return dict[theme][locale];
}

/* --------------------------------------------------------
 * LOCALIZED H2 TITLES FOR TOC
 * ------------------------------------------------------ */

const SECTION_TITLES: Record<
  Locale,
  { context: string; architecture: string; deep: string }
> = {
  en: {
    context: "Context",
    architecture: "Practical Architecture",
    deep: "Deep Case Analysis",
  },
  ru: {
    context: "Контекст",
    architecture: "Практическая архитектура",
    deep: "Глубокий разбор кейсов",
  },
  bg: {
    context: "Контекст",
    architecture: "Практична архитектура",
    deep: "Дълбок анализ на случаи",
  },
};

/* --------------------------------------------------------
 * GENERATE CONTENT HTML (FULLY LOCALIZED)
 * ------------------------------------------------------ */

function buildLongContent(locale: Locale, theme: CoreTheme): string {
  const base: Record<
    CoreTheme,
    Record<Locale, { intro: string; body: string; deep: string }>
  > = {
    business: {
      en: {
        intro:
          "Modern businesses compete not only on product, but on clarity, speed and perceived quality.",
        body:
          "A premium operations structure reduces friction and supports predictable growth.",
        deep:
          "Companies win when every interaction becomes a fulfilled promise.",
      },
      ru: {
        intro:
          "Современный бизнес конкурирует не только продуктом, но скоростью и качеством взаимодействия.",
        body:
          "Премиальные процессы уменьшают трение и дают предсказуемый рост.",
        deep:
          "Побеждают компании, которые выполняют каждое микрообещание клиенту.",
      },
      bg: {
        intro:
          "Съвременният бизнес печели чрез яснота, скорост и качество.",
        body:
          "Премиум процесите намаляват триенето и създават предвидим растеж.",
        deep:
          "Успехът идва при компании, които изпълняват всяко малко обещание.",
      },
    },

    ai: {
      en: {
        intro: "AI is now silent infrastructure for teams.",
        body: "It drafts, analyses and accelerates decisions.",
        deep: "Small companies gain enterprise-level capabilities.",
      },
      ru: {
        intro: "ИИ стал тихой инфраструктурой для бизнеса.",
        body: "Он анализирует данные и ускоряет принятие решений.",
        deep: "Малые компании получают возможности корпораций.",
      },
      bg: {
        intro: "AI вече е тиха инфраструктура за бизнеса.",
        body: "Той анализира и ускорява решенията.",
        deep: "Малкият бизнес получава корпоративни възможности.",
      },
    },

    design: {
      en: {
        intro: "Premium design is about removing noise.",
        body: "Structure and typography create perceived value.",
        deep: "Every micro-interaction reflects craftsmanship.",
      },
      ru: {
        intro: "Премиальный дизайн — это искусство убирать лишнее.",
        body: "Структура и типографика создают ощущение дороговизны.",
        deep: "Микровзаимодействия показывают внимание к деталям.",
      },
      bg: {
        intro: "Премиум дизайнът е изкуството да махнеш излишното.",
        body: "Структурата създава усещане за висока стойност.",
        deep: "Малки детайли издават майсторство.",
      },
    },

    seo: {
      en: {
        intro: "Modern SEO focuses on intent and structure.",
        body: "Clarity, performance and semantics drive ranking.",
        deep: "Schema strengthens visibility across search.",
      },
      ru: {
        intro: "Современное SEO — это намерения и структура.",
        body: "Чёткость и скорость — фундамент доверия.",
        deep: "Микроразметка усиливает видимость контента.",
      },
      bg: {
        intro: "Модерното SEO се базира на намерение и структура.",
        body: "Яснотата и скоростта носят доверие.",
        deep: "Schema повишава видимостта в търсачките.",
      },
    },

    ecommerce: {
      en: {
        intro: "Hesitation kills conversion.",
        body: "Premium stores guide the user with clarity.",
        deep: "Checkout is a trust test — fewer surprises = more sales.",
      },
      ru: {
        intro: "Сомнение убивает конверсию.",
        body: "Премиальные магазины ведут клиента максимально понятно.",
        deep: "Чекаут — тест доверия.",
      },
      bg: {
        intro: "Колебанието убива конверсията.",
        body: "Премиум магазините водят потребителя ясно.",
        deep: "Плащането е тест за доверие.",
      },
    },

    automation: {
      en: {
        intro: "Automation turns chaos into systems.",
        body: "Processes become predictable and efficient.",
        deep: "Clients feel stability instantly.",
      },
      ru: {
        intro: "Автоматизация превращает хаос в систему.",
        body: "Процессы становятся предсказуемыми.",
        deep: "Клиенты сразу чувствуют стабильность.",
      },
      bg: {
        intro: "Автоматизацията превръща хаоса в процес.",
        body: "Процесите стават предвидими.",
        deep: "Клиентите усещат стабилност.",
      },
    },

    devops: {
      en: {
        intro: "DevOps enables safe, fast growth.",
        body: "Automation reduces incidents and speeds delivery.",
        deep: "Strong foundations let teams focus on features.",
      },
      ru: {
        intro: "DevOps обеспечивает безопасный рост.",
        body: "Автоматизация уменьшает аварии.",
        deep: "Фундамент освобождает время для продукта.",
      },
      bg: {
        intro: "DevOps осигурява бърз и безопасен растеж.",
        body: "Автоматизацията намалява инцидентите.",
        deep: "Силната база освобождава фокус за функции.",
      },
    },
  };

  const t = base[theme][locale];
  const titles = SECTION_TITLES[locale];

  let html = "";

  html += `<h2>${titles.context}</h2>`;
  for (let i = 0; i < 5; i++) html += `<p>${t.intro}</p>`;

  html += `<h2>${titles.architecture}</h2>`;
  for (let i = 0; i < 5; i++) html += `<p>${t.body}</p>`;

  html += `<h2>${titles.deep}</h2>`;
  for (let i = 0; i < 5; i++) html += `<p>${t.deep}</p>`;

  return html;
}

/* --------------------------------------------------------
 * AUTO POSTS GENERATION
 * ------------------------------------------------------ */

const AUTO_POST_COUNT = 100;

function createAutoPostConfig(index: number): AutoPostConfig {
  const theme = THEMES[index % THEMES.length];
  return {
    slug: `auto-${theme}-post-${String(index + 1).padStart(3, "0")}`,
    category: CATEGORIES_BY_THEME[theme],
    theme,
    tags: TAGS_BY_THEME[theme],
  };
}

/* --------------------------------------------------------
 * LOCALIZED TITLES
 * ------------------------------------------------------ */

function getLocalizedTitle(locale: Locale, theme: CoreTheme, index: number): string {
  const n = index + 1;

  const dict: Record<CoreTheme, Record<Locale, string>> = {
    business: {
      en: `Digital Business Growth #${n}`,
      ru: `Стратегия цифрового роста #${n}`,
      bg: `Стратегии за дигитален растеж #${n}`,
    },
    ai: {
      en: `Practical AI for Teams #${n}`,
      ru: `Практический ИИ для компаний #${n}`,
      bg: `Практически ИИ за бизнес #${n}`,
    },
    design: {
      en: `Premium UI/UX #${n}`,
      ru: `Премиальный UI/UX #${n}`,
      bg: `Премиум UI/UX #${n}`,
    },
    seo: {
      en: `Modern SEO #${n}`,
      ru: `Современное SEO #${n}`,
      bg: `Модерно SEO #${n}`,
    },
    ecommerce: {
      en: `E-commerce Systems #${n}`,
      ru: `E-commerce системы #${n}`,
      bg: `E-commerce системи #${n}`,
    },
    automation: {
      en: `Process Automation #${n}`,
      ru: `Автоматизация процессов #${n}`,
      bg: `Автоматизация на процеси #${n}`,
    },
    devops: {
      en: `DevOps Practice #${n}`,
      ru: `DevOps практика #${n}`,
      bg: `DevOps практика #${n}`,
    },
  };

  return dict[theme][locale];
}

/* --------------------------------------------------------
 * DESCRIPTION LOCALIZATION
 * ------------------------------------------------------ */

function getLocalizedDescription(locale: Locale, theme: CoreTheme): string {
  const dict: Record<CoreTheme, Record<Locale, string>> = {
    business: {
      en: "A practical look at digital growth and operational clarity.",
      ru: "Практический взгляд на цифровой рост и процессы.",
      bg: "Практичен поглед към дигиталния растеж и процесите.",
    },
    ai: {
      en: "How AI accelerates teams without increasing headcount.",
      ru: "Как ИИ ускоряет работу без расширения штата.",
      bg: "Как ИИ ускорява работата без да разширява екипа.",
    },
    design: {
      en: "Principles for premium, clean UI/UX.",
      ru: "Принципы премиального и чистого UI/UX.",
      bg: "Премиум принципи за изчистен UI/UX.",
    },
    seo: {
      en: "SEO focused on value, clarity and structure.",
      ru: "SEO, основанное на ценности, структуре и прозрачности.",
      bg: "SEO, фокусирано върху стойност и структура.",
    },
    ecommerce: {
      en: "How to build high-conversion e-commerce systems.",
      ru: "Как создавать конверсионные e-commerce системы.",
      bg: "Как се изграждат конверсионни e-commerce системи.",
    },
    automation: {
      en: "Automation for onboarding, billing and communication.",
      ru: "Автоматизация онбординга, счётов и коммуникаций.",
      bg: "Автоматизация на онбординг, фактуриране и комуникация.",
    },
    devops: {
      en: "DevOps foundations for scalable teams.",
      ru: "Фундамент DevOps для стабильного роста.",
      bg: "DevOps основи за стабилен растеж.",
    },
  };

  return dict[theme][locale];
}

/* --------------------------------------------------------
 * POST FACTORY
 * ------------------------------------------------------ */

function createAutoPost(index: number): BlogPost {
  const cfg = createAutoPostConfig(index);
  const { slug, category, theme, tags } = cfg;

  const day = (index % 28) + 1;
  const month = 3 + Math.floor(index / 28);
  const dateIso = `2025-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const readingTimeMinutes = 12 + (index % 6);

  const coverImage = `/blog/covers/${theme}-${(index % 5) + 1}.png`;
  const coverOg = `/api/article-cover?slug=${encodeURIComponent(slug)}&lang=en`;

  const locales: Locale[] = ["en", "ru", "bg"];
  const localeData = {} as Record<Locale, LocalizedContentV2>;

  for (const locale of locales) {
    localeData[locale] = {
      title: getLocalizedTitle(locale, theme, index),
      description: getLocalizedDescription(locale, theme),
      contentHtml: buildLongContent(locale, theme),
      seoSummary: generateSeoSummary(theme, locale),
    };
  }

  return {
    slug,
    category,
    date: dateIso,
    readingTimeMinutes,
    tags,
    manualCover: undefined,
    coverImage,
    coverOg,

    localeData,
    contentHtml: {
      en: localeData.en.contentHtml,
      ru: localeData.ru.contentHtml,
      bg: localeData.bg.contentHtml,
    },
  };
}

/* --------------------------------------------------------
 * POSTS ARRAY
 * ------------------------------------------------------ */

const posts: BlogPost[] = Array.from({ length: AUTO_POST_COUNT }).map(
  (_, i) => createAutoPost(i)
);

/* --------------------------------------------------------
 * API EXPORTS
 * ------------------------------------------------------ */

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getAllPostsPreview(): BlogPostPreview[] {
  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getCover(post: BlogPostPreview): string {
  return (
    post.manualCover ||
    post.coverImage ||
    post.coverOg ||
    "/blog/default-cover.jpg"
  );
}

/* --------------------------------------------------------
 * CATEGORIES
 * ------------------------------------------------------ */

export function getAllCategories(): string[] {
  return Array.from(new Set(posts.map((p) => p.category)));
}

export function filterByCategory(category: string): BlogPostPreview[] {
  return posts.filter((p) => p.category === category);
}

export function getCategoriesWithCounts() {
  return getAllCategories().map((category) => ({
    category,
    count: posts.filter((p) => p.category === category).length,
  }));
}

/* --------------------------------------------------------
 * TAGS
 * ------------------------------------------------------ */

export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((p) => p.tags)));
}

export function filterByTag(tag: string): BlogPostPreview[] {
  return posts.filter((p) => p.tags.includes(tag));
}

export function getTagsWithCounts() {
  return getAllTags().map((tag) => ({
    tag,
    count: posts.filter((p) => p.tags.includes(tag)).length,
  }));
}

export const getPostsByTag = filterByTag;

/* --------------------------------------------------------
 * STRAPI SEEDING
 * ------------------------------------------------------ */

export function toStrapiSeed() {
  return posts.map((post) => ({
    slug: post.slug,
    category: post.category,
    tags: post.tags,
    date: post.date,
    readingTimeMinutes: post.readingTimeMinutes,
    coverImage: post.coverImage,
    coverOg: post.coverOg,
    locales: Object.entries(post.localeData).map(([locale, d]) => ({
      locale,
      title: d.title,
      description: d.description,
      contentHtml: d.contentHtml,
      seoSummary: d.seoSummary ?? "",
    })),
  }));
}
