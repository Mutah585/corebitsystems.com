// src/lib/blog/mockPosts.ts
import type { Locale } from "@/lib/i18n";

/* ---------------------------------------------
 * Types
 * -------------------------------------------- */
export interface LocalizedContent {
  title: string;
  description: string;
}

export interface BlogPostPreview {
  slug: string;
  date: string;
  readingTimeMinutes: number;
  tags: string[];
  coverImage?: string;   // ★ поддержка изображений
  localeData: Record<Locale, LocalizedContent>;
}

/* ---------------------------------------------
 * Mock posts (3 языка)
 * -------------------------------------------- */
const posts: BlogPostPreview[] = [
  {
    slug: "why-your-business-needs-a-modern-website",
    date: "2025-01-20",
    readingTimeMinutes: 4,
    tags: ["web", "business", "strategy"],
    coverImage: "/blog/covers/modern-website.jpg",
    localeData: {
      en: {
        title: "Why Your Business Needs a Modern Website",
        description:
          "A modern website is more than design — it is a sales engine, a trust signal, and the core of your digital ecosystem.",
      },
      ru: {
        title: "Почему вашему бизнесу нужен современный сайт",
        description:
          "Современный сайт — это не только дизайн, но и инструмент продаж, доверия и централизованной цифровой экосистемы.",
      },
      bg: {
        title: "Защо вашият бизнес се нуждае от модерен уебсайт",
        description:
          "Модерният уебсайт е повече от дизайн — той е двигател за продажби, доверие и цифрово присъствие.",
      },
    },
  },

  {
    slug: "mobile-apps-that-scale",
    date: "2025-01-10",
    readingTimeMinutes: 5,
    tags: ["mobile", "apps", "product"],
    coverImage: "/blog/covers/mobile-scale.jpg",
    localeData: {
      en: {
        title: "Mobile Apps That Scale With Your Business",
        description:
          "How scalable architecture and modular design allow mobile apps to grow without rebuilding everything from scratch.",
      },
      ru: {
        title: "Мобильные приложения, которые масштабируются вместе с бизнесом",
        description:
          "Почему масштабируемая архитектура и модульный подход позволяют развивать приложение без полной переработки.",
      },
      bg: {
        title: "Мобилни приложения, които растат заедно с вашия бизнес",
        description:
          "Как модулният дизайн и правилната архитектура позволяват скалируемост без излишно преработване.",
      },
    },
  },

  {
    slug: "automation-as-a-growth-engine",
    date: "2025-01-05",
    readingTimeMinutes: 6,
    tags: ["automation", "integrations", "crm"],
    coverImage: "/blog/covers/automation-engine.jpg",
    localeData: {
      en: {
        title: "Automation as a Growth Engine",
        description:
          "Automating repetitive tasks saves time, reduces errors, and frees your team for real business work.",
      },
      ru: {
        title: "Автоматизация как двигатель роста",
        description:
          "Почему автоматизация рутинных процессов экономит время, уменьшает ошибки и ускоряет рост компании.",
      },
      bg: {
        title: "Автоматизацията като двигател на растежа",
        description:
          "Автоматизацията намалява грешките, спестява време и позволява на екипа да се фокусира върху важните задачи.",
      },
    },
  },
];

/* ---------------------------------------------
 * API helpers
 * -------------------------------------------- */
export function getAllPosts(): BlogPostPreview[] {
  return posts;
}

export function generateCoverFor(title: string): string {
  const encoded = encodeURIComponent(title);
  return `/api/og?title=${encoded}`;
}