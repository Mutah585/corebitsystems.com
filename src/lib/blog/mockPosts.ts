// src/lib/blog/mockPosts.ts
import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * Blog Types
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

  /** NEW — ручная загрузка */
  manualCover?: string;

  coverImage?: string;
  coverOg?: string;

  localeData: Record<Locale, LocalizedContentV2>;
}

export interface BlogPost extends BlogPostPreview {
  contentHtml: Record<Locale, string>;
}

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

function generateSeoSummary(_: string): string {
  return "Corebit Systems auto-summary placeholder.";
}

function autoCover(slug: string, title: string, category: string): string {
  return `/api/article-cover?slug=${encodeURIComponent(
    slug
  )}&title=${encodeURIComponent(title)}&category=${encodeURIComponent(
    category
  )}&lang=en`;
}

/** Единая точка получения cover */
export function getCoverFor(post: BlogPostPreview): string {
  return (
    post.manualCover ||
    post.coverImage ||
    post.coverOg ||
    "/blog/default-cover.jpg"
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

    manualCover: undefined,
    coverImage: "/blog/covers/modern-website.png",
    coverOg: autoCover(
      "why-your-business-needs-a-modern-website",
      "Why Your Business Needs a Modern Website",
      "Business"
    ),

    localeData: {
      en: {
        title: "Why Your Business Needs a Modern Website",
        description:
          "A modern website is a sales engine, a trust signal, and the core of your digital ecosystem.",
        contentHtml: `<p>A modern website determines brand perception.</p>`,
        seoSummary: generateSeoSummary("modern website"),
      },
      ru: {
        title: "Почему вашему бизнесу нужен современный сайт",
        description:
          "Современный сайт — это инструмент продаж, доверия и цифровой экосистемы.",
        contentHtml: `<p>Современный сайт формирует впечатление о компании.</p>`,
        seoSummary: generateSeoSummary("современный сайт"),
      },
      bg: {
        title: "Защо бизнесът ви се нуждае от модерен сайт",
        description: "Модерният сайт е двигател за продажби и доверие.",
        contentHtml: `<p>Уебсайтът определя дигиталната идентичност.</p>`,
        seoSummary: generateSeoSummary("модерен сайт"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

    {
    slug: "how-ai-changes-small-businesses",
    category: "AI & Automation",
    date: "2025-01-18",
    readingTimeMinutes: 5,
    tags: ["ai", "automation", "business"],

    manualCover: undefined,
    coverImage: "/blog/covers/ai-small-business.png",
    coverOg: autoCover(
      "how-ai-changes-small-businesses",
      "How AI Changes Small Businesses",
      "AI"
    ),

    localeData: {
      en: {
        title: "How AI Is Transforming Small Businesses",
        description:
          "AI tools help reduce routine work, increase efficiency, and unlock new growth opportunities for companies of any size.",
        contentHtml: `<p>AI automates daily operations and allows teams to focus on high-value tasks.</p>`,
        seoSummary: generateSeoSummary("ai small business"),
      },
      ru: {
        title: "Как ИИ трансформирует малый бизнес",
        description:
          "ИИ снижает рутину, повышает эффективность и открывает новые возможности роста.",
        contentHtml: `<p>ИИ автоматизирует процессы и освобождает сотрудников для важной работы.</p>`,
        seoSummary: generateSeoSummary("ии малый бизнес"),
      },
      bg: {
        title: "Как ИИ променя малкия бизнес",
        description:
          "Инструментите с изкуствен интелект оптимизират работата и отварят нови възможности.",
        contentHtml: `<p>ИИ автоматизира ежедневните задачи и подобрява продуктивността.</p>`,
        seoSummary: generateSeoSummary("ai business bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English content…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

  {
    slug: "principles-of-premium-ui-ux",
    category: "Design",
    date: "2025-01-15",
    readingTimeMinutes: 6,
    tags: ["design", "ui", "ux", "branding"],

    manualCover: undefined,
    coverImage: "/blog/covers/ui-ux-premium.png",
    coverOg: autoCover(
      "principles-of-premium-ui-ux",
      "Principles of Premium UI/UX",
      "Design"
    ),

    localeData: {
      en: {
        title: "Principles of Premium UI/UX",
        description:
          "Clean structure, clear hierarchy, and micro-interactions create a luxury-grade user experience.",
        contentHtml: `<p>Premium UX focuses on clarity, consistency and emotional connection.</p>`,
        seoSummary: generateSeoSummary("ui ux premium"),
      },
      ru: {
        title: "Принципы премиального UI/UX",
        description:
          "Чистая структура, иерархия и микроанимации создают премиальный пользовательский опыт.",
        contentHtml: `<p>Премиальный UX строится на ясности, последовательности и эмоциях.</p>`,
        seoSummary: generateSeoSummary("ui ux премиальный"),
      },
      bg: {
        title: "Принципи на премиум UI/UX",
        description:
          "Елегантната структура и микроанимациите създават усещане за лукс във всеки продукт.",
        contentHtml: `<p>Премиум UX се основава на простота и внимание към детайла.</p>`,
        seoSummary: generateSeoSummary("ui ux bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

  {
    slug: "seo-in-2025-what-really-matters",
    category: "SEO",
    date: "2025-01-12",
    readingTimeMinutes: 7,
    tags: ["seo", "marketing", "ranking"],

    manualCover: undefined,
    coverImage: "/blog/covers/seo-2025.png",
    coverOg: autoCover(
      "seo-in-2025-what-really-matters",
      "SEO in 2025 — What Really Matters",
      "SEO"
    ),

    localeData: {
      en: {
        title: "SEO in 2025: What Actually Matters",
        description:
          "User intent, structured data, and page experience define ranking success in modern search engines.",
        contentHtml: `<p>SEO has shifted toward quality and semantic relevance.</p>`,
        seoSummary: generateSeoSummary("seo 2025"),
      },
      ru: {
        title: "SEO в 2025 году: что действительно важно",
        description:
          "Поведенческие факторы, структура данных и UX определяют успех сайта.",
        contentHtml: `<p>SEO стало намного более ориентированным на смысл и качество.</p>`,
        seoSummary: generateSeoSummary("seo 2025 ru"),
      },
      bg: {
        title: "SEO през 2025: какво е важно",
        description:
          "Намерението на потребителя и добрата структура на страницата са ключови.",
        contentHtml: `<p>SEO се развива към по-високо качество и релевантност.</p>`,
        seoSummary: generateSeoSummary("seo bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

  {
    slug: "building-high-converting-ecommerce",
    category: "E-commerce",
    date: "2025-01-09",
    readingTimeMinutes: 6,
    tags: ["ecommerce", "sales", "ux"],

    manualCover: undefined,
    coverImage: "/blog/covers/ecommerce-convert.png",
    coverOg: autoCover(
      "building-high-converting-ecommerce",
      "Building High-Converting E-commerce",
      "E-commerce"
    ),

    localeData: {
      en: {
        title: "How to Build a High-Converting E-commerce Website",
        description:
          "Speed, trust signals, product structure, and checkout flow define conversion success.",
        contentHtml: `<p>E-commerce depends on clarity and frictionless UX.</p>`,
        seoSummary: generateSeoSummary("ecommerce high converting"),
      },
      ru: {
        title: "Как создать e-commerce с высокой конверсией",
        description:
          "Скорость, доверие и грамотная архитектура страниц определяют продажи.",
        contentHtml: `<p>Обычно продажи растут после оптимизации карточек и чекаута.</p>`,
        seoSummary: generateSeoSummary("ecommerce ru"),
      },
      bg: {
        title: "Как да направим e-commerce с висока конверсия",
        description:
          "Структурата, скоростта и доверието са най-важните фактори.",
        contentHtml: `<p>Конверсията зависи от UX и бързината.</p>`,
        seoSummary: generateSeoSummary("ecomm bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

  {
    slug: "automating-client-onboarding",
    category: "Automation",
    date: "2025-01-07",
    readingTimeMinutes: 5,
    tags: ["automation", "crm", "operations"],

    manualCover: undefined,
    coverImage: "/blog/covers/onboarding-automation.png",
    coverOg: autoCover(
      "automating-client-onboarding",
      "Automating Client Onboarding",
      "Automation"
    ),

    localeData: {
      en: {
        title: "Automating Client Onboarding",
        description:
          "Automation saves hours each week and creates a smoother customer experience.",
        contentHtml: `<p>Standardized onboarding increases retention.</p>`,
        seoSummary: generateSeoSummary("client onboarding"),
      },
      ru: {
        title: "Автоматизация онбординга клиентов",
        description:
          "Автоматизация экономит часы и делает обслуживание клиентов стабильным.",
        contentHtml: `<p>Онбординг — это ключ к удержанию клиентов.</p>`,
        seoSummary: generateSeoSummary("онбординг"),
      },
      bg: {
        title: "Автоматизация на клиентския онбординг",
        description:
          "Добре изградените процеси намаляват грешките и ускоряват работата.",
        contentHtml: `<p>Онбордингът влияе пряко на успеха.</p>`,
        seoSummary: generateSeoSummary("onboarding bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
    },
  },

  {
    slug: "devops-for-fast-growing-startups",
    category: "DevOps",
    date: "2025-01-05",
    readingTimeMinutes: 7,
    tags: ["devops", "cloud", "scaling"],

    manualCover: undefined,
    coverImage: "/blog/covers/devops-startups.png",
    coverOg: autoCover(
      "devops-for-fast-growing-startups",
      "DevOps for Fast-Growing Startups",
      "DevOps"
    ),

    localeData: {
      en: {
        title: "DevOps for Fast-Growing Startups",
        description:
          "Automated deployments, monitoring, and CI/CD pipelines help teams ship faster and safer.",
        contentHtml: `<p>Startups benefit greatly from stable DevOps foundations.</p>`,
        seoSummary: generateSeoSummary("devops startup"),
      },
      ru: {
        title: "DevOps для быстрорастущих стартапов",
        description:
          "CI/CD, мониторинг и автоматизация ускоряют выход фич и повышают надёжность.",
        contentHtml: `<p>DevOps — фундамент масштабирования.</p>`,
        seoSummary: generateSeoSummary("devops ru"),
      },
      bg: {
        title: "DevOps за растящи стартъпи",
        description:
          "Автоматизацията позволява бързо и сигурно развитие на продукта.",
        contentHtml: `<p>DevOps е критичен за екипите в растеж.</p>`,
        seoSummary: generateSeoSummary("devops bg"),
      },
    },

    contentHtml: {
      en: "<p>Full English…</p>",
      ru: "<p>Полный русский…</p>",
      bg: "<p>Пълен български…</p>",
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

export function getCover(post: BlogPostPreview): string {
  return getCoverFor(post);
}

/** Категории */
export function getAllCategories(): string[] {
  return Array.from(new Set(posts.map((p) => p.category)));
}

export function filterByCategory(category: string): BlogPostPreview[] {
  return posts.filter((p) => p.category === category);
}

export function getCategoriesWithCounts(): { category: string; count: number }[] {
  return getAllCategories().map((category) => ({
    category,
    count: posts.filter((p) => p.category === category).length,
  }));
}

/** Теги */
export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((p) => p.tags)));
}

export function filterByTag(tag: string): BlogPostPreview[] {
  return posts.filter((p) => p.tags.includes(tag));
}

export function getTagsWithCounts(): { tag: string; count: number }[] {
  return getAllTags().map((tag) => ({
    tag,
    count: posts.filter((p) => p.tags.includes(tag)).length,
  }));
}

/** Alias for blog/tag pages */
export const getPostsByTag = filterByTag;


