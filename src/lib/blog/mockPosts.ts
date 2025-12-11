// src/lib/blog/mockPosts.ts
// Auto-generated scalable blog data for Corebit Systems
// 100 long-form posts, 3 locales, fully compatible with CombinedPost + SEO V8 + BlogCard + BlogSection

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
 * SEO SUMMARY GENERATOR
 * ------------------------------------------------------ */

function generateSeoSummary(key: string): string {
  switch (key) {
    case "business":
      return "Strategic, premium-level insights for growing businesses in the digital era.";
    case "ai":
      return "How AI and automation reshape operations, marketing and decision-making.";
    case "design":
      return "Premium UI/UX principles for products that feel expensive and effortless.";
    case "seo":
      return "Modern SEO focused on intent, structure, UX and long-term trust signals.";
    case "ecommerce":
      return "High-conversion e-commerce strategies based on clarity, trust and speed.";
    case "automation":
      return "Automation of workflows, onboarding and CRM for predictable business growth.";
    case "devops":
      return "DevOps foundations enabling teams to ship fast and scale safely.";
    default:
      return "Premium long-form content by Corebit Systems.";
  }
}

/* --------------------------------------------------------
 * LONG-FORM CONTENT GENERATOR
 * ------------------------------------------------------ */

function buildLongContent(locale: Locale, theme: CoreTheme): string {
  const base: Record<
    CoreTheme,
    Record<Locale, { intro: string; body: string; deep: string }>
  > = {
    business: {
      en: {
        intro:
          "Modern businesses compete not only on product, but on clarity, speed and perceived quality across every digital touchpoint.",
        body:
          "A premium approach to operations means fewer manual steps, more predictable results and a structure where each process is intentional and minimal.",
        deep:
          "The companies that win are the ones that remove friction, deliver consistency and treat every interaction as a small promise kept.",
      },
      ru: {
        intro:
          "Современный бизнес конкурирует не только продуктом, но скоростью, прозрачностью и ощущением качества на каждом цифровом касании.",
        body:
          "Премиальный подход к процессам означает меньше ручной рутины, более предсказуемый результат и структуру, где каждый шаг логичен.",
        deep:
          "Выигрывают компании, которые устраняют трение, обеспечивают стабильность и каждый раз выполняют своё обещание клиенту.",
      },
      bg: {
        intro:
          "Съвременният бизнес се конкурира не само с продукта, но и с бързината, яснотата и усещането за качество във всяка дигитална точка.",
        body:
          "Премиум подходът означава по-малко ръчна работа, повече предвидимост и добре подредени процеси.",
        deep:
          "Успешните компании са тези, които премахват триенето и доставят последователно качество.",
      },
    },
    ai: {
      en: {
        intro: "AI is now infrastructure — quiet, reliable and deeply integrated.",
        body:
          "It becomes a digital assistant that drafts, checks, analyses and accelerates decision-making.",
        deep:
          "Small companies benefit the most, gaining capabilities that previously required huge teams.",
      },
      ru: {
        intro: "ИИ стал частью ежедневной инфраструктуры бизнеса.",
        body:
          "Он помогает анализировать, структурировать данные, освобождать время и снижать стоимость операций.",
        deep:
          "Особенно сильно выигрывают малые компании — они получают доступ к технологиям корпоративного уровня.",
      },
      bg: {
        intro: "AI вече е част от ежедневната инфраструктура.",
        body:
          "Той анализира, подрежда информация и ускорява вземането на решения.",
        deep:
          "Малките бизнеси получават възможности, достъпни преди само за корпорации.",
      },
    },
    design: {
      en: {
        intro:
          "Premium design is not decoration — it is the art of removing the unnecessary.",
        body:
          "Clean structure, rhythm and typography create an interface that feels expensive.",
        deep:
          "Every hover, transition and micro-interaction expresses attention to detail.",
      },
      ru: {
        intro:
          "Премиальный дизайн — это редактирование, а не украшательства.",
        body:
          "Структура, ритм и типографика создают ощущение дорогого продукта.",
        deep:
          "Каждый переход и наведение — жест уважения к пользователю.",
      },
      bg: {
        intro:
          "Премиум дизайнът е умението да премахнеш излишното.",
        body:
          "Подредената структура и типография създават усещане за висок клас.",
        deep:
          "Всеки детайл говори за отношение към качеството.",
      },
    },
    seo: {
      en: {
        intro: "Modern SEO is about intent, clarity and user experience.",
        body:
          "Search engines reward structure, performance, accessibility and honest value.",
        deep:
          "Schema, clean HTML and strong IA amplify the site’s visibility.",
      },
      ru: {
        intro: "Современное SEO — это намерения пользователя, структура и опыт.",
        body:
          "Поисковые системы поощряют быстрые, понятные и честные сайты.",
        deep:
          "Чистый HTML, микроразметка и архитектура усиливают любой контент.",
      },
      bg: {
        intro: "Модерното SEO е за потребителско намерение и структура.",
        body:
          "Търсачките награждават бързи и ясни сайтове с висока стойност.",
        deep:
          "Schema и чист HTML подсилват съдържанието.",
      },
    },
    ecommerce: {
      en: {
        intro: "In e-commerce, hesitation kills conversion.",
        body:
          "Premium stores design product pages like landing pages: clarity, trust and flow.",
        deep:
          "Checkout becomes a trust test — fewer surprises = more sales.",
      },
      ru: {
        intro: "В e-commerce любое сомнение убивает конверсию.",
        body:
          "Сильные магазины делают карточку товара как лендинг.",
        deep:
          "Чекаут — тест доверия. Чем меньше неожиданностей, тем выше продажи.",
      },
      bg: {
        intro: "В e-commerce всяко колебание струва пари.",
        body:
          "Добри магазини изграждат продуктови страници като лендинги.",
        deep:
          "Плащането е тест за доверие.",
      },
    },
    automation: {
      en: {
        intro:
          "Automation turns chaos into predictable systems.",
        body:
          "Onboarding, billing and communication run smoother when structured.",
        deep:
          "Clients feel the stability instantly.",
      },
      ru: {
        intro: "Автоматизация превращает хаос в систему.",
        body:
          "Онбординг, счета и коммуникация работают предсказуемо.",
        deep:
          "Клиент чувствует стабильность сразу.",
      },
      bg: {
        intro: "Автоматизацията превръща хаоса в предвидим процес.",
        body:
          "Упорядочените стъпки намаляват грешките.",
        deep:
          "Клиентът усеща спокойствие.",
      },
    },
    devops: {
      en: {
        intro:
          "DevOps enables fast teams to grow safely.",
        body:
          "Automation, monitoring and reproducible environments reduce incidents.",
        deep:
          "Strong foundations free teams to focus on features.",
      },
      ru: {
        intro: "DevOps — фундамент стабильного роста.",
        body:
          "Мониторинг, автоматизация и предсказуемые окружения уменьшают аварии.",
        deep:
          "Сильная база освобождает время для продукта.",
      },
      bg: {
        intro: "DevOps е основа за стабилен растеж.",
        body:
          "Автоматизацията и наблюдението намаляват инцидентите.",
        deep:
          "Добрата основа позволява по-бърза работа.",
      },
    },
  };

  const t = base[theme][locale];
  let html = "";

  const sections = [
    { h2: "Context", text: t.intro },
    { h2: "Practical Architecture", text: t.body },
    { h2: "Deep Case Analysis", text: t.deep },
  ];

  for (const s of sections) {
    html += `<h2>${s.h2}</h2>`;
    for (let i = 0; i < 5; i++) html += `<p>${s.text}</p>`;
  }

  return html;
}

/* --------------------------------------------------------
 * AUTO CONFIG FOR 100 POSTS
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
  switch (theme) {
    case "business":
      return locale === "ru"
        ? `Стратегия цифрового роста #${n}`
        : locale === "bg"
        ? `Стратегии за дигитален растеж #${n}`
        : `Digital Business Growth #${n}`;
    case "ai":
      return locale === "ru"
        ? `Практический ИИ для компаний #${n}`
        : locale === "bg"
        ? `Практически ИИ за бизнес #${n}`
        : `Practical AI for Teams #${n}`;
    case "design":
      return locale === "ru"
        ? `Премиальный UI/UX #${n}`
        : locale === "bg"
        ? `Премиум UI/UX #${n}`
        : `Premium UI/UX #${n}`;
    case "seo":
      return locale === "ru"
        ? `Современное SEO #${n}`
        : locale === "bg"
        ? `Модерно SEO #${n}`
        : `Modern SEO #${n}`;
    case "ecommerce":
      return locale === "ru"
        ? `E-commerce системы #${n}`
        : locale === "bg"
        ? `E-commerce системи #${n}`
        : `E-commerce Systems #${n}`;
    case "automation":
      return locale === "ru"
        ? `Автоматизация процессов #${n}`
        : locale === "bg"
        ? `Автоматизация на процеси #${n}`
        : `Process Automation #${n}`;
    case "devops":
      return locale === "ru"
        ? `DevOps практика #${n}`
        : locale === "bg"
        ? `DevOps практика #${n}`
        : `DevOps Practice #${n}`;
  }
}

/* --------------------------------------------------------
 * LOCALIZED DESCRIPTIONS
 * ------------------------------------------------------ */

function getLocalizedDescription(locale: Locale, theme: CoreTheme): string {
  switch (theme) {
    case "business":
      return locale === "ru"
        ? "Практический взгляд на цифровой рост и системное развитие бизнеса."
        : locale === "bg"
        ? "Практичен поглед към дигиталния растеж и структуриране на процеси."
        : "A practical look at digital growth and operational structure.";
    case "ai":
      return locale === "ru"
        ? "Как ИИ помогает бизнесу ускоряться без увеличения штата."
        : locale === "bg"
        ? "Как ИИ ускорява бизнеса без да разширява екипа."
        : "How AI accelerates work without bloating headcount.";
    case "design":
      return locale === "ru"
        ? "Принципы премиального UI/UX и минималистичного интерфейса."
        : locale === "bg"
        ? "Принципи за премиум UI/UX и изчистен дизайн."
        : "Principles for premium, minimal UI/UX.";
    case "seo":
      return locale === "ru"
        ? "SEO, ориентированное на ценность и структуру."
        : locale === "bg"
        ? "SEO, фокусирано върху стойността и структурата."
        : "SEO focused on value, structure and user intent.";
    case "ecommerce":
      return locale === "ru"
        ? "Как создавать конверсионные e-commerce системы."
        : locale === "bg"
        ? "Как се изграждат конверсионни e-commerce системи."
        : "How to build conversion-focused e-commerce systems.";
    case "automation":
      return locale === "ru"
        ? "Автоматизация онбординга, счетов и коммуникаций."
        : locale === "bg"
        ? "Автоматизация на процеси, онбординг и фактуриране."
        : "Automation for onboarding, billing and communication.";
    case "devops":
      return locale === "ru"
        ? "Фундамент DevOps, позволяющий быстро расти."
        : locale === "bg"
        ? "DevOps основа за стабилен и бърз растеж."
        : "DevOps foundations for fast, reliable growth.";
  }
}

/* --------------------------------------------------------
 * POST FACTORY
 * ------------------------------------------------------ */

function createAutoPost(index: number): BlogPost {
  const cfg = createAutoPostConfig(index);
  const { slug, category, theme, tags } = cfg;

  const day = (index % 28) + 1;
  const month = 3 + Math.floor(index / 28); // distribute months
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
      seoSummary: generateSeoSummary(theme),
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
 * POSTS ARRAY — 100 AUTO POSTS
 * ------------------------------------------------------ */

const posts: BlogPost[] = Array.from({ length: AUTO_POST_COUNT }).map((_, i) =>
  createAutoPost(i)
);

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
  return post.manualCover || post.coverImage || post.coverOg || "/blog/default-cover.jpg";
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
 * STRAPI SEED HELPER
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
