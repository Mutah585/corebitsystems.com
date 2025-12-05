// src/lib/blog/mockPosts.ts
import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * Blog Types
 * ------------------------------------------------------ */

/** Локализованный контент одной статьи */
export interface LocalizedContentV2 {
  title: string;
  description: string;
  contentHtml: string; // полноценная HTML-версия статьи
  seoSummary?: string; // AI summary
}

/** Превью карточки (для BlogSection и списка статей) */
export interface BlogPostPreview {
  slug: string;
  category: string;
  date: string;
  readingTimeMinutes: number;
  tags: string[];
  coverImage?: string;
  coverOg?: string;
  localeData: Record<Locale, LocalizedContentV2>;
}

/** Полная статья */
export interface BlogPost extends BlogPostPreview {
  contentHtml: Record<Locale, string>;
}

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

export function generateOgFor(title: string): string {
  const encoded = encodeURIComponent(title);
  return `/api/og/article?title=${encoded}`;
}

/** Мок для AI SEO summary — потом подключим реальную модель */
function generateSeoSummary(text: string): string {
  return (
    "Corebit Systems analysis: this post highlights key principles and " +
    "offers actionable insights for modern digital product development."
  );
}

/* --------------------------------------------------------
 * POSTS
 * ------------------------------------------------------ */

const posts: BlogPost[] = [
  {
    slug: "why-your-business-needs-a-modern-website",
    category: "Business",
    date: "2025-01-20",
    readingTimeMinutes: 4,
    tags: ["web", "business", "strategy"],
    coverImage: "/blog/covers/modern-website.jpg",
    coverOg: generateOgFor("Why Your Business Needs a Modern Website"),
    localeData: {
      en: {
        title: "Why Your Business Needs a Modern Website",
        description:
          "A modern website is more than design — it is a sales engine, a trust signal, and the core of your digital ecosystem.",
        contentHtml: `
          <p>A modern website determines how your brand is perceived online.</p>
          <p>It influences trust, conversion rates, visibility, and client experience.</p>
        `,
        seoSummary: generateSeoSummary("modern website business"),
      },
      ru: {
        title: "Почему вашему бизнесу нужен современный сайт",
        description:
          "Современный сайт — это не только дизайн, но и инструмент продаж, доверия и централизованной цифровой экосистемы.",
        contentHtml: `
          <p>Современный сайт формирует первое впечатление о вашем бизнесе.</p>
          <p>Он влияет на доверие клиентов, продажи и эффективность компании.</p>
        `,
        seoSummary: generateSeoSummary("современный сайт бизнес"),
      },
      bg: {
        title: "Защо вашият бизнес се нуждае от модерен уебсайт",
        description:
          "Модерният уебсайт е повече от дизайн — той е двигател за продажби и доверие.",
        contentHtml: `
          <p>Уебсайтът определя как клиентите възприемат вашия бизнес.</p>
          <p>Той е основа на дигиталната ви идентичност.</p>
        `,
        seoSummary: generateSeoSummary("модерен сайт бизнес"),
      },
    },
    contentHtml: {
      en: "<p>Full English content…</p>",
      ru: "<p>Полный русский контент…</p>",
      bg: "<p>Пълно българско съдържание…</p>",
    },
  },

  {
    slug: "mobile-apps-that-scale",
    category: "Mobile Development",
    date: "2025-01-10",
    readingTimeMinutes: 5,
    tags: ["mobile", "apps", "product"],
    coverImage: "/blog/covers/mobile-scale.jpg",
    coverOg: generateOgFor("Mobile Apps That Scale"),
    localeData: {
      en: {
        title: "Mobile Apps That Scale With Your Business",
        description:
          "How scalable architecture and modular design allow mobile apps to grow without rebuilding everything from scratch.",
        contentHtml: "<p>Mobile scaling fundamentals…</p>",
        seoSummary: generateSeoSummary("mobile scalable architecture"),
      },
      ru: {
        title: "Мобильные приложения, которые масштабируются вместе с бизнесом",
        description:
          "Масштабируемая архитектура позволяет развивать приложение без полной переработки.",
        contentHtml: "<p>Основы масштабирования мобильных приложений…</p>",
        seoSummary: generateSeoSummary("мобильные приложения масштабируемость"),
      },
      bg: {
        title: "Мобилни приложения, които растат заедно с вашия бизнес",
        description:
          "Правилната архитектура позволява развитие без излишно преработване.",
        contentHtml: "<p>Основи на мобилната архитектура…</p>",
        seoSummary: generateSeoSummary("мобилни приложения скалируемост"),
      },
    },
    contentHtml: {
      en: "<p>Full English content…</p>",
      ru: "<p>Полный русский контент…</p>",
      bg: "<p>Пълно българско съдържание…</p>",
    },
  },

  {
    slug: "automation-as-a-growth-engine",
    category: "Automation",
    date: "2025-01-05",
    readingTimeMinutes: 6,
    tags: ["automation", "integrations", "crm"],
    coverImage: "/blog/covers/automation-engine.jpg",
    coverOg: generateOgFor("Automation as a Growth Engine"),
    localeData: {
      en: {
        title: "Automation as a Growth Engine",
        description:
          "Automating repetitive tasks saves time, reduces errors, and frees your team for real business work.",
        contentHtml: "<p>Automation can dramatically scale operations…</p>",
        seoSummary: generateSeoSummary("automation growth"),
      },
      ru: {
        title: "Автоматизация как двигатель роста",
        description:
          "Автоматизация экономит время, уменьшает ошибки и ускоряет рост компании.",
        contentHtml: "<p>Автоматизация позволяет масштабировать бизнес…</p>",
        seoSummary: generateSeoSummary("автоматизация рост"),
      },
      bg: {
        title: "Автоматизацията като двигател на растежа",
        description:
          "Автоматизацията намалява грешките и повишава ефективността.",
        contentHtml: "<p>Автоматизацията може да увеличи капацитета на фирмата…</p>",
        seoSummary: generateSeoSummary("автоматизация растеж"),
      },
    },
    contentHtml: {
      en: "<p>Full English content…</p>",
      ru: "<p>Полный русский контент…</p>",
      bg: "<p>Пълно българско съдържание…</p>",
    },
  },
];

/* --------------------------------------------------------
 * API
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

/** Получить все уникальные категории */
export function getAllCategories(): string[] {
  return Array.from(new Set(posts.map((p) => p.category)));
}

/** Фильтр по тегам */
export function filterByTag(tag: string): BlogPostPreview[] {
  return posts.filter((p) => p.tags.includes(tag));
}

/** Фильтр по категории */
export function filterByCategory(category: string): BlogPostPreview[] {
  return posts.filter((p) => p.category === category);
}

/* --------------------------------------------------------
 * Additional helpers (Categories & Tags)
 * ------------------------------------------------------ */

export function getPostsByCategory(category: string): BlogPostPreview[] {
  return posts.filter((p) => p.category === category);
}

export function getPostsByTag(tag: string): BlogPostPreview[] {
  return posts.filter((p) => p.tags.includes(tag));
}

export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((p) => p.tags)));
}

export function getTagsWithCounts(): { tag: string; count: number }[] {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag,
    count: posts.filter((p) => p.tags.includes(tag)).length,
  }));
}

export function getCategoriesWithCounts(): {
  category: string;
  count: number;
}[] {
  const cats = getAllCategories();
  return cats.map((c) => ({
    category: c,
    count: posts.filter((p) => p.category === c).length,
  }));
}
