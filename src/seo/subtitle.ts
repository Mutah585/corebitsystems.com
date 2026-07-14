// seo/subtitle.ts
// ===============================================
// Subtitle Engine — V9 ULTRA+
// Максимально совместимый с generateSeo V8.1
// ===============================================

/* --------------------------------------------------------
 * TYPES
 * ------------------------------------------------------ */
export type SubtitleLang = "en" | "ru" | "bg";

export type ToneProfile =
  | "luxury"
  | "minimal"
  | "techPremium"
  | "corporate"
  | "human";

export type IndustryProfile =
  | "generic"
  | "it"
  | "saas"
  | "ecommerce"
  | "fintech";

interface SubtitleOptions {
  lang?: SubtitleLang;
  tone?: ToneProfile;
  industry?: IndustryProfile;
  includeCta?: boolean;
}

/* --------------------------------------------------------
 * STOPWORDS
 * ------------------------------------------------------ */
const STOPWORDS: Record<SubtitleLang, Set<string>> = {
  en: new Set([
    "the","and","with","your","this","that","from","page","for",
    "into","about","over","under","our","you","we","of","to",
    "in","on","is","are","it","by","a","an"
  ]),
  ru: new Set([
    "и","или","для","как","что","это","в","во","на","над","под","из","к",
    "от","до","мы","вы","они","ваш","ваши","наш","наши","то","чем","тем",
    "об","по","при","о","же","ли","бы"
  ]),
  bg: new Set([
    "и","или","за","как","това","в","на","под","от","до","ние","вие","те",
    "ваш","наш","че","което","са","е"
  ])
};

/* --------------------------------------------------------
 * DETECT LANGUAGE
 * ------------------------------------------------------ */
export function detectLang(text: string): SubtitleLang {
  const t = text.toLowerCase();
  if (/[ъьощюйя]/.test(t)) return "bg";
  if (/[а-яё]/.test(t)) return "ru";
  return "en";
}

/* --------------------------------------------------------
 * CLEANERS
 * ------------------------------------------------------ */
const clean = (t: string) =>
  t.replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const truncate = (t: string, max: number) => {
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const last = cut.lastIndexOf(" ");
  return (last > 0 ? cut.slice(0, last) : cut) + "…";
};

/* --------------------------------------------------------
 * SENTENCE EXTRACTOR
 * ------------------------------------------------------ */
function extractSentence(title: string, description?: string): string | null {
  const combined = clean(`${title}. ${description ?? ""}`);

  const sentences = combined
    .split(/[.!?…]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 25 && s.length < 140);

  if (!sentences.length) return null;

  const t = title.toLowerCase();

  return (
    sentences.find((s) => !s.toLowerCase().includes(t)) ||
    sentences[0]
  );
}

/* --------------------------------------------------------
 * KEYWORD EXTRACTOR
 * ------------------------------------------------------ */
function extractKeywords(
  text: string,
  lang: SubtitleLang,
  max = 7
): string | null {
  const stop = STOPWORDS[lang];
  const tokens = clean(text)
    .toLowerCase()
    .split(/[\s,.;:()"'«»\-–—/]+/)
    .map((w) => w.replace(/^[^a-zа-я0-9]+|[^a-zа-я0-9]+$/gi, ""))
    .filter((w) => w.length > 3 && !stop.has(w));

  if (!tokens.length) return null;

  return tokens
    .slice(0, max)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

/* --------------------------------------------------------
 * INDUSTRY DETECTION
 * ------------------------------------------------------ */
function detectIndustry(text: string): IndustryProfile {
  const t = text.toLowerCase();

  if (t.includes("fintech") || t.includes("bank") || t.includes("payment"))
    return "fintech";

  if (t.includes("ecommerce") || t.includes("shop") || t.includes("store"))
    return "ecommerce";

  if (t.includes("saas") || t.includes("crm") || t.includes("subscription"))
    return "saas";

  if (t.includes("app") || t.includes("web") || t.includes("software"))
    return "it";

  return "generic";
}

/* --------------------------------------------------------
 * PAGE TYPE DETECTION
 * ------------------------------------------------------ */
function detectPageType(title: string):
  | "home"
  | "about"
  | "service"
  | "contact"
  | "blog"
  | "legal"
  | "generic" {
  const t = title.toLowerCase();
  if (t.includes("contact") || t.includes("контакт")) return "contact";
  if (t.includes("service") || t.includes("услу")) return "service";
  if (t.includes("about") || t.includes("о нас") || t.includes("за нас")) return "about";
  if (t.includes("blog") || t.includes("стать")) return "blog";
  if (t.includes("privacy") || t.includes("terms") || t.includes("policy"))
    return "legal";
  if (t.includes("home") || t.includes("главн")) return "home";
  return "generic";
}

/* --------------------------------------------------------
 * DEFAULT TONE PER PAGE TYPE
 * ------------------------------------------------------ */
function defaultTone(pageType: string): ToneProfile {
  switch (pageType) {
    case "home":
    case "service":
      return "techPremium";
    case "about":
    case "contact":
      return "human";
    case "blog":
      return "minimal";
    case "legal":
      return "corporate";
    default:
      return "corporate";
  }
}

/* --------------------------------------------------------
 * CTA
 * ------------------------------------------------------ */
function getCta(
  lang: SubtitleLang,
  tone: ToneProfile,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  industry: IndustryProfile
): string {
  const EN = {
    techPremium: "Build with experts who ship great products.",
    luxury: "Premium digital craftsmanship.",
    minimal: "Launch faster. Improve smarter.",
    corporate: "Enterprise-grade digital solutions.",
    human: "Let’s talk about your project."
  };

  const RU = {
    techPremium: "Создавайте продукт с экспертами премиум-класса.",
    luxury: "Цифровой продукт премиум-уровня.",
    minimal: "Запускайтесь быстрее. Улучшайте умнее.",
    corporate: "Корпоративные цифровые решения.",
    human: "Обсудим ваш проект."
  };

  const BG = {
    techPremium: "Създавайте с експерти от премиум клас.",
    luxury: "Премиум дигитално майсторство.",
    minimal: "Стартирайте по-бързо. Подобрявайте по-умно.",
    corporate: "Корпоративни дигитални решения.",
    human: "Нека поговорим за вашия проект."
  };

  const langTable = { en: EN, ru: RU, bg: BG };
  return langTable[lang][tone];
}

/* --------------------------------------------------------
 * TONE REWRITER
 * ------------------------------------------------------ */
function rewriteTone(
  text: string,
  lang: SubtitleLang,
  tone: ToneProfile,
  industry: IndustryProfile
): string {
  let r = text;

  if (lang === "en") {
    if (tone === "luxury" || tone === "techPremium") {
      r = r.replace(/solutions?/gi, "premium solutions");
    }
    if (industry === "ecommerce") {
      r = r.replace(/store/gi, "high-converting store");
    }
  }

  if (lang === "ru") {
    if (tone === "luxury" || tone === "techPremium") {
      r = r.replace(/решени[ея]/gi, "премиальные решения");
    }
    if (industry === "ecommerce") {
      r = r.replace(/магазин/gi, "конверсионный магазин");
    }
  }

  if (lang === "bg") {
    if (tone === "luxury" || tone === "techPremium") {
      r = r.replace(/решения/gi, "премиум решения");
    }
  }

  return r;
}

/* --------------------------------------------------------
 * MAIN ENGINE — generateSmartSubtitle V9
 * ------------------------------------------------------ */
export function generateSmartSubtitle(
  title: string,
  description?: string,
  opts?: SubtitleLang | SubtitleOptions
): string {
  const raw = clean(`${title} ${description ?? ""}`);

  let options: SubtitleOptions = {};
  let lang: SubtitleLang;

  if (typeof opts === "string") {
    lang = opts;
  } else {
    options = opts ?? {};
    lang = options.lang ?? detectLang(raw);
  }

  const pageType = detectPageType(title);
  const tone: ToneProfile = options.tone ?? defaultTone(pageType);
  const industry: IndustryProfile = options.industry ?? detectIndustry(raw);

  const maxLen = { en: 70, ru: 80, bg: 75 }[lang];

  // 1 — Sentence
  const sentence = extractSentence(title, description);
  if (sentence) {
    let s = truncate(sentence, maxLen);
    s = rewriteTone(s, lang, tone, industry);
    if (options.includeCta) {
      const cta = getCta(lang, tone, industry);
      s = truncate(`${s} — ${cta}`, maxLen);
    }
    return s;
  }

  // 2 — Keywords
  const kw = extractKeywords(raw, lang, 7);
  if (kw) {
    let s = rewriteTone(kw, lang, tone, industry);
    if (options.includeCta) {
      const cta = getCta(lang, tone, industry);
      s = truncate(`${s} — ${cta}`, maxLen);
    }
    return truncate(s, maxLen);
  }

  // 3 — Fallback
  let fallback = truncate(raw.split(" ").slice(0, 12).join(" "), maxLen);
  fallback = rewriteTone(fallback, lang, tone, industry);

  if (options.includeCta) {
    const cta = getCta(lang, tone, industry);
    fallback = truncate(`${fallback} — ${cta}`, maxLen);
  }

  return fallback;
}
