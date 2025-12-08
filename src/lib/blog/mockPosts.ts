// src/lib/blog/mockPosts.ts
// Auto-generated scalable blog data for Corebit Systems
// 100 long-form posts, 3 locales, TOC-ready HTML, Strapi-friendly structure.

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

  manualCover?: string;
  coverImage?: string;
  coverOg?: string;

  localeData: Record<Locale, LocalizedContentV2>;
}

export interface BlogPost extends BlogPostPreview {
  contentHtml: Record<Locale, string>;
}

/* --------------------------------------------------------
 * Themes & Config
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

function generateSeoSummary(key: string): string {
  switch (key) {
    case "business":
      return "Strategic, premium-level insights for growing businesses in the digital era.";
    case "ai":
      return "How AI and automation reshape operations, marketing and decision-making.";
    case "design":
      return "Premium UI/UX principles for products that feel expensive and effortless.";
    case "seo":
      return "Modern SEO focused on intent, structure, UX and long‑term trust signals.";
    case "ecommerce":
      return "High-conversion e‑commerce strategies built on clarity, trust and speed.";
    case "automation":
      return "Automation of workflows, onboarding and client management for predictable growth.";
    case "devops":
      return "DevOps foundations that let fast teams ship safely and scale with confidence.";
    default:
      return "Corebit Systems premium content for modern digital businesses.";
  }
}

/* --------------------------------------------------------
 * Long-form content generator
 * ------------------------------------------------------ */

function buildLongContent(locale: Locale, theme: CoreTheme): string {
  // Base paragraphs per theme+locale – reused and expanded to reach long-form size
  const base: Record<CoreTheme, Record<Locale, { intro: string; body: string; deep: string }>> = {
    business: {
      en: {
        intro:
          "Modern businesses compete not only on product, but on clarity, speed and perceived quality across every digital touchpoint.",
        body:
          "A premium approach to operations means fewer manual steps, more predictable results and a structure where each process can be explained in one sentence. Customers feel this as confidence and stability.",
        deep:
          "The companies that win are usually not the loudest, but the ones that structure their thinking, remove friction and turn each interaction into a small, consistent promise kept.",
      },
      ru: {
        intro:
          "Современный бизнес конкурирует не только продуктом, но скоростью, прозрачностью и ощущением качества на каждом цифровом касании.",
        body:
          "Премиальный подход к процессам означает меньше ручной рутины, более предсказуемый результат и понятную структуру, где каждый шаг можно описать одним предложением.",
        deep:
          "Выигрывают не самые громкие компании, а те, кто последовательно убирает трение, выстраивает систему и каждый раз выполняет своё обещание клиенту.",
      },
      bg: {
        intro:
          "Съвременният бизнес се конкурира не само с продукта, но и с бързината, яснотата и усещането за качество във всяка дигитална точка на контакт.",
        body:
          "Премиум подходът към процесите означава по-малко ръчна работа, повече предвидимост и структура, в която всяка стъпка може да бъде обяснена с едно изречение.",
        deep:
          "Побеждават не най-шумните компании, а тези, които премахват триенето, изграждат система и последователно изпълняват своите обещания към клиента.",
      },
    },
    ai: {
      en: {
        intro:
          "AI moves from an experiment to daily infrastructure. It quietly takes over repetitive tasks and opens room for real thinking.",
        body:
          "Instead of ‘replacing people’, the strongest AI setups become digital assistants for teams: drafting, checking, prioritising and surfacing patterns that humans would miss in the noise.",
        deep:
          "Small businesses especially benefit, because they suddenly access capabilities that were previously reserved for corporations with large teams and budgets.",
      },
      ru: {
        intro:
          "ИИ перестал быть экспериментом и стал частью повседневной инфраструктуры бизнеса. Он незаметно забирает на себя рутину и освобождает место для мышления.",
        body:
          "Сильные внедрения ИИ не «заменяют людей», а усиливают команды: помогают анализировать, проверять, структурировать и находить закономерности в большом массиве данных.",
        deep:
          "Особенно сильно ИИ меняет малый бизнес — тот, у кого раньше не было доступа к дорогим системам и аналитике корпоративного уровня.",
      },
      bg: {
        intro:
          "Изкуственият интелект вече не е експеримент, а ежедневна инфраструктура. Той поема повтарящите се задачи и оставя хората да мислят стратегически.",
        body:
          "Добре внедреният ИИ не заменя екипа, а го усилва: анализира, проверява, структурира и открива модели, които човек трудно би видял сам.",
        deep:
          "Най-голямата трансформация се усеща при малките бизнеси, които получават възможности, достъпни преди само за корпорации.",
      },
    },
    design: {
      en: {
        intro:
          "Premium design is not about visual noise, but about ruthless editing. What you remove is often more important than what you add.",
        body:
          "When structure, typography and rhythm are aligned, the interface feels calm. Users instantly sense that the product is ‘expensive’ even before they consciously analyse it.",
        deep:
          "Each interaction, hover state and transition becomes a small expression of the brand’s attitude to detail and respect for the user’s time.",
      },
      ru: {
        intro:
          "Премиальный дизайн — это не про «дорогие» картинки, а про редактирование. Главное — что вы убрали, а не что добавили.",
        body:
          "Когда структура, типографика и ритм выстроены, интерфейс становится спокойным. Пользователь ощущает «дороговизну» продукта ещё до рациональной оценки.",
        deep:
          "Каждое наведение, каждый скролл и каждый переход — маленький жест внимания к пользователю и деталям.",
      },
      bg: {
        intro:
          "Премиум дизайнът не е просто ефектна визия, а умението да се премахне излишното. Това, което отсъства, е също толкова важно, колкото и това, което присъства.",
        body:
          "Когато структурата, типографията и ритъмът са подравнени, интерфейсът се усеща спокоен и завършен. Потребителят интуитивно възприема продукта като „висок клас“.",
        deep:
          "Всеки детайл – от анимацията до малките реакции при действие – изразява отношението на бранда към качеството и времето на потребителя.",
      },
    },
    seo: {
      en: {
        intro:
          "SEO in 2025 is closer to product design than to keyword spreadsheets. It’s about how the whole experience answers real questions.",
        body:
          "Search engines model intent. They reward clear structure, fast response, accessibility and content that solves the user’s problem without manipulation.",
        deep:
          "Technical excellence amplifies good content — schema, clean HTML, performance budgets and robust information architecture.",
      },
      ru: {
        intro:
          "SEO в 2025 году ближе к продуктовой работе, чем к подбору ключевых слов. В центре — пользователь и его задача.",
        body:
          "Поисковые системы моделируют намерения. Они поощряют быстрые, структурированные и честные сайты, а не манипуляции и трюки из прошлого.",
        deep:
          "Техническое качество усиливает сильный контент: чистый код, микроразметка, скорость, продуманная архитектура страниц.",
      },
      bg: {
        intro:
          "SEO през 2025 е по-близо до продуктовото мислене, отколкото до списък с ключови думи. Важен е целият опит на потребителя.",
        body:
          "Търсачките възнаграждават структуриран, бърз и честен контент, който реално решава проблем, вместо да манипулира алгоритъма.",
        deep:
          "Техническото ниво подсилва съдържанието: schema markup, чист HTML, бързина и стабилна информационна архитектура.",
      },
    },
    ecommerce: {
      en: {
        intro:
          "In e‑commerce, every hesitation costs money. Design, copy and performance either reduce friction or silently kill conversion.",
        body:
          "Strong stores treat product pages like landing pages: focused storytelling, social proof, guarantees and crystal-clear actions.",
        deep:
          "The checkout flow becomes a trust test. The fewer surprises, the higher the completion rate.",
      },
      ru: {
        intro:
          "В e‑commerce любая пауза стоит денег. Интерфейс, текст и скорость либо снимают сомнения, либо незаметно убивают конверсию.",
        body:
          "Сильные магазины относятся к карточке товара как к посадочной странице: история, выгоды, отзывы, гарантии и понятный следующий шаг.",
        deep:
          "Чекаут превращается в тест на доверие. Чем меньше сюрпризов и отвлечений, тем выше процент завершённых оплат.",
      },
      bg: {
        intro:
          "В онлайн търговията всяко колебание струва пари. Дизайнът, текстът и скоростта или намаляват триенето, или тиха убиват конверсията.",
        body:
          "Успешните магазини третират продуктовата страница като лендинг: история, ползи, социални доказателства и ясен призив за действие.",
        deep:
          "Процесът на плащане е тест за доверие. Колкото по-малко шум и стъпки, толкова повече успешно завършени поръчки.",
      },
    },
    automation: {
      en: {
        intro:
          "Automation is not about robots replacing people; it is about processes becoming reliable, measurable and calm.",
        body:
          "When onboarding, invoicing and communication run through clear workflows, teams stop ‘putting out fires’ and focus on meaningful work.",
        deep:
          "Clients feel the difference instantly: responses are timely, agreements are clear, and the relationship feels structured instead of chaotic.",
      },
      ru: {
        intro:
          "Автоматизация — это не про «роботы вместо людей», а про спокойные, предсказуемые и измеримые процессы.",
        body:
          "Когда онбординг, счета и коммуникация проходят через понятные сценарии, команда перестаёт жить в режиме тушения пожаров.",
        deep:
          "Клиент чувствует это сразу: ответы приходят вовремя, шаги понятны, сотрудничество ощущается как система, а не хаос.",
      },
      bg: {
        intro:
          "Автоматизацията не е просто заменяне на хора с софтуер, а превръщане на процесите в предвидими и спокойни.",
        body:
          "Когато онбордингът, фактурирането и комуникацията са подредени в ясни стъпки, екипът спира да гаси пожари и започва да създава стойност.",
        deep:
          "Клиентът усеща сигурност: знае какво следва, получава навременни отговори и вижда, че зад бизнеса стои работеща система.",
      },
    },
    devops: {
      en: {
        intro:
          "DevOps is the invisible layer that allows a product to grow without collapsing under its own success.",
        body:
          "Automated deployments, monitoring and reproducible environments turn ‘moving fast’ from a slogan into a safe daily practice.",
        deep:
          "The right foundations mean fewer emergencies, calmer teams and more energy available for features instead of firefighting.",
      },
      ru: {
        intro:
          "DevOps — это невидимый фундамент, который позволяет продукту расти, не ломаясь под собственным успехом.",
        body:
          "Автоматизированные деплои, мониторинг и воспроизводимые окружения превращают «быструю разработку» в безопасную рутину.",
        deep:
          "Правильная инфраструктура означает меньше аварий, больше контроля и больше времени на развитие продукта.",
      },
      bg: {
        intro:
          "DevOps е невидимият слой, който позволява на продукта да расте стабилно, без да се разпада при натоварване.",
        body:
          "Автоматизираните деплои, мониторингът и предвидимите среди правят бързото развитие безопасно и контролирано.",
        deep:
          "Стабилната основа означава по-малко инциденти, повече фокус върху продукта и по-спокоен екип.",
      },
    },
  };

  const themeBase = base[theme][locale] ?? base[theme]["en" as Locale];

  const sections: { h2: string; h3: string; accent: string }[] = [
    {
      h2: locale === "ru"
        ? "Контекст и новые требования"
        : locale === "bg"
        ? "Контекст и нови очаквания"
        : "Context and New Expectations",
      h3: locale === "ru"
        ? "Почему старые подходы больше не работают"
        : locale === "bg"
        ? "Защо старите подходи вече не са достатъчни"
        : "Why old approaches are no longer enough",
      accent: themeBase.intro,
    },
    {
      h2: locale === "ru"
        ? "Практическая архитектура"
        : locale === "bg"
        ? "Практична архитектура"
        : "Practical Architecture",
      h3: locale === "ru"
        ? "Как выстроить систему шаг за шагом"
        : locale === "bg"
        ? "Как да изградим система стъпка по стъпка"
        : "Building the system step by step",
      accent: themeBase.body,
    },
    {
      h2: locale === "ru"
        ? "Масштабирование без хаоса"
        : locale === "bg"
        ? "Мащабиране без хаос"
        : "Scaling Without Chaos",
      h3: locale === "ru"
        ? "Как сохранить управляемость при росте"
        : locale === "bg"
        ? "Как да запазим контрол при растеж"
        : "Keeping control as you grow",
      accent: themeBase.deep,
    },
  ];

  let html = "";

  for (const section of sections) {
    html += `<h2>${section.h2}</h2>`;
    html += `<p>${section.accent}</p>`;
    html += `<h3>${section.h3}</h3>`;
    // repeat body paragraphs to reach long-form feel
    for (let i = 0; i < 4; i++) {
      html += `<p>${section.accent}</p>`;
    }
  }

  // extra deep-dive block for real long-form size
  const extra =
    locale === "ru"
      ? "Глубокий разбор отдельных сценариев показывает, как небольшие изменения в структуре, интерфейсе или автоматизации приводят к непропорционально большому результату — и по выручке, и по стабильности."
      : locale === "bg"
      ? "Дълбокият анализ на конкретни сценарии показва как малки промени в структурата, интерфейса или автоматизацията водят до непропорционално голям ефект – и в приходите, и в стабилността."
      : "A deeper look at concrete scenarios shows how small structural changes in flows, interfaces or automation often produce outsized gains in both revenue and stability.";

  html += `<h2>${
    locale === "ru"
      ? "Глубокий разбор кейсов"
      : locale === "bg"
      ? "Дълбок анализ на реални случаи"
      : "Deep Case Analysis"
  }</h2>`;
  for (let i = 0; i < 6; i++) {
    html += `<p>${extra}</p>`;
  }

  return html;
}

/* --------------------------------------------------------
 * Auto config for 100 posts
 * ------------------------------------------------------ */

const AUTO_POST_COUNT = 100;

function createAutoPostConfig(index: number): AutoPostConfig {
  const theme = THEMES[index % THEMES.length];
  const category = CATEGORIES_BY_THEME[theme];
  const tags = TAGS_BY_THEME[theme];

  const slug = `auto-${theme}-post-${String(index + 1).padStart(3, "0")}`;

  return {
    slug,
    category,
    theme,
    tags,
  };
}

/* --------------------------------------------------------
 * Title / Description per theme & locale
 * ------------------------------------------------------ */

function getLocalizedTitle(locale: Locale, theme: CoreTheme, index: number): string {
  const n = index + 1;
  switch (theme) {
    case "business":
      return locale === "ru"
        ? `Стратегия цифрового роста бизнеса #${n}`
        : locale === "bg"
        ? `Стратегии за дигитален растеж #${n}`
        : `Digital Business Growth Playbook #${n}`;
    case "ai":
      return locale === "ru"
        ? `Практический ИИ для компаний #${n}`
        : locale === "bg"
        ? `Практически ИИ за бизнес #${n}`
        : `Practical AI for Modern Teams #${n}`;
    case "design":
      return locale === "ru"
        ? `Премиальный UI/UX на практике #${n}`
        : locale === "bg"
        ? `Премиум UI/UX на практика #${n}`
        : `Premium UI/UX in Practice #${n}`;
    case "seo":
      return locale === "ru"
        ? `Современное SEO без мифов #${n}`
        : locale === "bg"
        ? `Модерно SEO без митове #${n}`
        : `Modern SEO Without Myths #${n}`;
    case "ecommerce":
      return locale === "ru"
        ? `Конверсия в e‑commerce: системный подход #${n}`
        : locale === "bg"
        ? `Конверсия в онлайн търговията #${n}`
        : `High-Converting E‑commerce Systems #${n}`;
    case "automation":
      return locale === "ru"
        ? `Автоматизация процессов и онбординга #${n}`
        : locale === "bg"
        ? `Автоматизация на процеси и онбординг #${n}`
        : `Automation & Onboarding Systems #${n}`;
    case "devops":
      return locale === "ru"
        ? `DevOps-основа быстрых продуктовых команд #${n}`
        : locale === "bg"
        ? `DevOps база за бързоразвиващи се екипи #${n}`
        : `DevOps Foundations for Fast Teams #${n}`;
  }
}

function getLocalizedDescription(locale: Locale, theme: CoreTheme): string {
  switch (theme) {
    case "business":
      return locale === "ru"
        ? "Практический взгляд на то, как выстроить цифровую систему роста: сайт, процессы, сервис и аналитика."
        : locale === "bg"
        ? "Практичен поглед към дигиталния растеж – сайт, процеси, обслужване и аналитика."
        : "A practical look at structuring digital growth: website, operations, service and analytics.";
    case "ai":
      return locale === "ru"
        ? "Как ИИ и автоматизация помогают малым и средним компаниям работать быстрее и чище без увеличения штата."
        : locale === "bg"
        ? "Как ИИ и автоматизацията помагат на малкия и средния бизнес да работи по-бързо и чисто без да разширява екипа."
        : "How AI and automation help small and mid-sized companies move faster without bloating headcount.";
    case "design":
      return locale === "ru"
        ? "Принципы премиального интерфейса, который ощущается дорогим, но остаётся простым и понятным."
        : locale === "bg"
        ? "Принципи за премиум интерфейси – изчистени, ясни и усещащи се като висок клас."
        : "Principles for interfaces that feel premium, calm and effortless to use.";
    case "seo":
      return locale === "ru"
        ? "Современное SEO, где на первом месте пользователь и качество контента, а не манипуляции под алгоритмы."
        : locale === "bg"
        ? "Модерно SEO, фокусирано върху потребителя и стойността, а не върху трикове към алгоритъма."
        : "Modern SEO built around user value, structure and long-term trust, not tricks.";
    case "ecommerce":
      return locale === "ru"
        ? "Как превратить интернет-магазин в предсказуемую систему продаж с высокой конверсией."
        : locale === "bg"
        ? "Как да превърнем онлайн магазина в предвидима система за продажби с висока конверсия."
        : "Turning an online store into a predictable, conversion-focused sales system.";
    case "automation":
      return locale === "ru"
        ? "Онбординг, счета, напоминания и CRM как единая автоматизированная система вместо хаотичных задач."
        : locale === "bg"
        ? "Онбординг, фактури, напомняния и CRM като една работеща автоматизирана система."
        : "Onboarding, billing, reminders and CRM as one coherent, automated system.";
    case "devops":
      return locale === "ru"
        ? "Фундамент DevOps-практик, на котором можно безопасно строить быстрорастущий продукт."
        : locale === "bg"
        ? "DevOps основа, върху която може да се изгради бързо растящ продукт без да се губи стабилност."
        : "DevOps foundations you need to scale products fast without losing reliability.";
  }
}

/* --------------------------------------------------------
 * Post factory
 * ------------------------------------------------------ */

function createAutoPost(index: number): BlogPost {
  const cfg = createAutoPostConfig(index);
  const { slug, category, theme, tags } = cfg;

  const day = (index % 28) + 1;
  const month = 2 + Math.floor(index / 28); // spread a bit over months
  const dateIso = `2025-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const readingTimeMinutes = 14 + (index % 7);

  const coverBase = `/blog/covers/${theme}-${(index % 5) + 1}.png`;
  const coverOg = `/api/article-cover?slug=${encodeURIComponent(slug)}&title=${encodeURIComponent(
    "Corebit Systems Article"
  )}&category=${encodeURIComponent(category)}&lang=en`;

  const locales: Locale[] = ["en", "ru", "bg"] as Locale[];

  const localeData = {} as Record<Locale, LocalizedContentV2>;

  for (const locale of locales) {
    const title = getLocalizedTitle(locale, theme, index);
    const description = getLocalizedDescription(locale, theme);
    const contentHtml = buildLongContent(locale, theme);
    const seoSummary = generateSeoSummary(theme);

    localeData[locale] = {
      title,
      description,
      contentHtml,
      seoSummary,
    };
  }

  const contentHtmlPerLocale: Record<Locale, string> = {
    en: localeData["en" as Locale].contentHtml,
    ru: localeData["ru" as Locale].contentHtml,
    bg: localeData["bg" as Locale].contentHtml,
  };

  return {
    slug,
    category,
    date: dateIso,
    readingTimeMinutes,
    tags,
    manualCover: undefined,
    coverImage: coverBase,
    coverOg,

    localeData,
    contentHtml: contentHtmlPerLocale,
  };
}

/* --------------------------------------------------------
 * POSTS ARRAY — 100 auto-generated long-form posts
 * ------------------------------------------------------ */

const posts: BlogPost[] = Array.from({ length: AUTO_POST_COUNT }).map((_, index) =>
  createAutoPost(index)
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

/* -------------------------------
 * Categories
 * ----------------------------- */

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

/* -------------------------------
 * Tags
 * ----------------------------- */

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

export const getPostsByTag = filterByTag;

/* --------------------------------------------------------
 * Strapi seed helper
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
    locales: Object.entries(post.localeData).map(([locale, data]) => ({
      locale,
      title: data.title,
      description: data.description,
      contentHtml: data.contentHtml,
      seoSummary: data.seoSummary ?? "",
    })),
  }));
}
