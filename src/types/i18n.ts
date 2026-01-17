// src/types/i18n.ts
import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

/* ============================================================
   GDPR BLOCK
============================================================ */
export interface GDPRSection {
  banner: {
    title: string;
    description: string;
    privacyLink: string;
    cookieLink: string;
    settings: string;
    rejectAll: string;
    acceptAll: string;
    termsAcceptance: string;
  };
  settings: {
    title: string;
    description: string;
    back: string;
    rejectAll: string;
    save: string;
    categories: {
      necessary: { title: string; alwaysOn: string; description: string };
      analytics: { title: string; description: string };
      marketing: { title: string; description: string };
      preferences: { title: string; description: string };
    };
  };
}

/* ============================================================
   SERVICES BLOCK — FINAL, STABLE, EXTENSIBLE
============================================================ */

/* ------------------------------------------------------------
 * Shared FAQ item (Layer 1 / Layer 2 / Layer 3)
 * ---------------------------------------------------------- */
export interface ServicesFaqItem {
  question: string;
  answer: string;
}

/* ------------------------------------------------------------
 * Services Intro (Layer 1 authority block)
 * Used by <ServicesIntro />
 * ---------------------------------------------------------- */
export interface ServicesIntroSection {
  /** Hidden H1 for SEO (Layer 1 only) */
  seoH1: string;

  /** Small labels */
  whatWeDoLabel: string;
  howWeWorkLabel: string;

  /** Main heading */
  heading: {
    main: string;
    sub: string;
  };

  /** Main descriptions */
  descriptionPrimary: string;
  descriptionSecondary: string;

  /** Principles list (right column) */
  principles: string[];

  /** Footer note */
  footerNote: string;
}

/* ------------------------------------------------------------
 * Services Section (Layer 1 — /services)
 * ---------------------------------------------------------- */
export interface ServicesSection {
  /** Page title & subtitle */
  title: string;
  subtitle: string;

  /** 🔥 Intro block (What we do / How we work) */
  intro: ServicesIntroSection;

  /** UI labels / CTAs */
  pricingTitle: string;
  learnMore: string;
  midCta: string;
  welcomeBack: string;
  servicesVisited: string;
  getInTouch: string;
  contactUs: string;
  readyToStart: string;

  /** Optional category labels */
  web?: string;
  mobile?: string;
  saas?: string;

  /** Layer 1 → Layer 2 navigation */
  serviceTitles: Record<ServiceSlug, string>;
  serviceDescriptions: Record<ServiceSlug, string>;

  /** Layer 3 item titles */
  serviceItems: Record<ServiceItemKey, string>;

  /** Item details (Layer 3 UI) */
  serviceDetails: Partial<
    Record<
      ServiceItemKey,
      {
        description?: string;
        benefits?: string[];
        deliverables?: string[];
      }
    >
  >;

  /** Item prices */
  servicePrices: Partial<Record<ServiceItemKey, string>>;

  /** 🔥 Layer 1 FAQ (authority + SEO) */
  faq?: ServicesFaqItem[];

  /** UI labels */
  labels: {
    price: string;
    whyItMatters: string;
    whatYouGet: string;
  };
}

/* ------------------------------------------------------------
 * Services SEO Section (Layer 2 — /services/[slug])
 * ---------------------------------------------------------- */
export type ServicesSeoSection = {
  [slug in ServiceSlug]?: {
    h1: string;
    intro: string;
    problems: string[];
    process: string[];
    useCases: {
      title: string;
      description: string;
    }[];
    outcomes: string[];
    whyChoose: string[];
    faq: ServicesFaqItem[];
    cta: string;
  };
};

/* ------------------------------------------------------------
 * Services — Item-level SEO (Layer 3)
 * ---------------------------------------------------------- */
export interface ServicesItemSeoEntry {
  h1?: string;
  intro?: string;
  problems?: string[];
  process?: string[];
  useCases?: {
    title: string;
    description?: string;
  }[];
  outcomes?: string[];
  whyChoose?: string[];
  faq?: ServicesFaqItem[];
  cta?: string;
}

export type ServicesItemsSeo = Partial<
  Record<ServiceSlug, Partial<Record<ServiceItemKey, ServicesItemSeoEntry>>>
>;

/* ------------------------------------------------------------
 * Services UI Layer (presentation / layout copy)
 * ---------------------------------------------------------- */
export interface ServicesUiSection {
  hero: {
    kicker: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    trustChips: string[];
  };

  problems: {
    kicker: string;
    title: string;
    subtitle: string;
  };

  process: {
    kicker: string;
    title: string;
    subtitle: string;
    side: {
      kicker: string;
      textBefore: string;
      emphasis: string;
      textAfter: string;
      chips: string[];
    };
  };

  useCases: {
    kicker: string;
    title: string;
    subtitle: string;
    itemLabel: string;
    arrow: string;
  };

  outcomes: {
    kicker: string;
    title: string;
    subtitle: string;
    side: {
      kicker: string;
      textBefore: string;
      emphasis: string;
      textAfter: string;
      stats: {
        label: string;
        value: string;
      }[];
    };
  };

  why: {
    kicker: string;
    title: string;
    subtitle: string;
    itemLabel: string;
  };

  pricing: {
    kicker: string;
    subtitle: string;
    categoryLabel: string;
    categoryHint: string;
    fallbackCategoryTitles: string[];
    fallbackCategoryTitleDefault: string;
    cardArrow: string;
    cardEmptyDetails: string;
    cardFooterLeft: string;
  };

  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    itemLabel: string;
    footerNote?: string;
  };

  finalCta: {
    kicker: string;
    note: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

/* ========================================================================
   SERVICES — LAYER 3 UI (Item page UI copy)
======================================================================== */

export type ServicesItemsUiSection = {
  hero: {
    ctaPrimary: string; // "Discuss your project"
    ctaSecondary: string; // "View scope"
    microNote: string; // "Clear scope..."
    kickerFallbackService: string; // "Service" fallback
  };

  execSummary: {
    kicker: string; // "Executive summary"
    title: string; // "What this deliverable is designed to achieve"
    body: string; // paragraph text
    stats: Array<{ label: string; value: string }>; // Approach/Focus/Delivery
  };

  commitments: {
    kicker: string; // "Commitments"
    intro: string; // "The default operating model:"
    note: string; // bottom note under list
    defaultItems: string[];
    variants?: {
      sla?: string[];
      hosting?: string[];
    };
  };

  sections: {
    problems: { kicker: string; title: string; description: string };
    process: { kicker: string; title: string; description: string; stepLabel: string }; // "Step"
    useCases: {
      kicker: string;
      title: string;
      description: string;
      itemLabel: string; // "Use case"
    };
  };

  details: {
    kicker: string; // "Scope clarity"
    title: string; // "What you get — and what you don’t"
    description: string; // intro paragraph
    outcomesDescription: string; // text under outcomes
    principlesLabel: string; // "Principles"
    deliverablesFallback: string;

    scopeHint: {
      title: string; // "Scope boundaries"
      body: string;
    };

    notIncluded: {
      label: string; // "Intentionally not included"
      description: string;
      defaultItems: string[];
      variants?: {
        support?: string[];
        hosting?: string[];
      };
    };
  };

  delivery: {
    kicker: string; // "Operations"
    title: string; // "Typical delivery expectations"
    description: string;
    priceLabel: string; // "Starting from"
    cards: {
      timelineLabel: string;
      involvementLabel: string;
      outcomeLabel: string;
    };
    values: {
      timelineDefault: string;
      timelineSupportOrSla: string;

      involvementDefault: string;
      involvementSla: string;

      outcomeDefault: string;
    };
  };

  faq: {
    kicker: string; // "Clarity"
    title: string; // "Frequently asked questions"
    description: string;
    itemLabel: string; // "FAQ"
  };

  finalCta: {
    kicker: string; // "Next step"
    body: string;
    microNote: string; // "No obligations..."
    primary: string; // "Contact us"
    secondary: string; // "Back to service"
  };
};

/* ============================================================
   PRICING UI — GLOBAL (used across services)
============================================================ */
export interface PricingUiSection {
  from: string;
  perMonth: string;
}

/* ============================================================
   FOOTER BLOCK
============================================================ */
export interface FooterSection {
  rights: string;
  companyDescription: string;

  services: string;
  navigation: string;
  contact: string;
  contactUs: string;
  privacyPolicy: string;
  termsOfService: string;
  cookiePolicy: string;
  sitemap: string;

  replyTime: string; // ← NEW (We reply within 24 hours)
  termsAcceptance: string; // ← NEW (browse-wrap acceptance)

  servicesList: {
    web: string;
    mobile: string;
    support: string;
    integrations: string;
    packages: string;
  };

  navList: {
    home: string;
    about: string;
    services: string;
    blog: string;
    projects: string;
    contact: string;
  };
}

/* ============================================================
   NOT FOUND 404
============================================================ */
export interface NotFoundSection {
  title: string;
  descriptionMeta: string;
  description: string;
  button: string;
}

/* ============================================================
   COOKIE POLICY PAGE
============================================================ */
export interface CookiePolicySection {
  title: string;

  meta: {
    lastUpdatedLabel: string; // e.g. "Last updated"
  };

  sections: {
    intro: {
      text: string;
    };

    whatAreCookies: {
      title: string;
      text: string;
      bullets: {
        session: string;
        persistent: string;
      };
    };

    whoWeAre: {
      title: string;
      text: string;
      privacyPolicyLinkLabel: string; // e.g. "Privacy Policy"
    };

    types: {
      title: string;

      necessary: {
        title: string;
        text: string;
        legalBasis: string;
      };

      analytics: {
        title: string;
        text: string;
        examplesTitle: string;
        examples: string[];
        legalBasis: string;
      };

      marketing: {
        title: string;
        text: string;
        examplesTitle: string;
        examples: string[];
        legalBasis: string;
      };

      preferences: {
        title: string;
        text: string;
        legalBasis: string;
      };
    };

    thirdParty: {
      title: string;
      text: string;
    };

    duration: {
      title: string;
      text: string;
      bullets: {
        session: string;
        persistent: string;
      };
      note: string;
    };

    managing: {
      title: string;
      text: string;
      options: string[]; // Cookie settings panel, browser settings
      note: string; // disabling may affect functionality
    };

    rights: {
      title: string;
      text: string;
      items: string[];
      note: string; // see privacy policy
    };

    updates: {
      title: string;
      text: string;
    };

    contact: {
      title: string;
      text: string;
      privacyPolicyLinkLabel: string;
    };
  };
}

/* ============================================================
   PRIVACY POLICY PAGE
============================================================ */
export interface PrivacyPolicySection {
  title: string;
  sections: {
    introduction: { title: string; text: string };

    scope: { title: string; text: string };

    dataCollected: {
      title: string;
      items: string[];
    };

    dataUsage: {
      title: string;
      items: string[];
    };

    legalBasis: {
      title: string;
      items: string[];
    };

    cookies: {
      title: string;
      text: string;
      linkLabel: string;
    };

    dataSharing: {
      title: string;
      text: string;
    };

    internationalTransfers: {
      title: string;
      text: string;
    };

    dataRetention: {
      title: string;
      text: string;
    };

    security: {
      title: string;
      text: string;
    };

    rights: {
      title: string;
      text: string;
      linkText: string;
      linkLabel: string;
    };

    children: {
      title: string;
      text: string;
    };

    updates: {
      title: string;
      text: string;
    };

    contact: {
      title: string;
      text: string;
    };

    lastUpdated: string;
  };
}

/* ============================================================
   PRIVACY REQUEST PAGE
============================================================ */
export interface PrivacyRequestSection {
  /* Page header */
  title: string;
  description: string;

  /* Informational sections */
  sections: {
    whoCanRequest: {
      title: string;
      text: string;
    };

    requestTypes: {
      title: string;
      items: string[];
    };

    howToSubmit: {
      title: string;
      text: string;
    };

    responseTime: {
      title: string;
      text: string;
    };

    identityVerification: {
      title: string;
      text: string;
    };

    contact: {
      title: string;
      text: string;
    };

    lastUpdated: string;
  };

  /* Privacy request form */
  form: {
    title: string;

    fields: {
      fullName: string;
      email: string;
      requestType: string;
      message: string;
    };

    placeholders: {
      fullName: string;
      email: string;
      requestType: string;
      message: string;
    };

    options: {
      access: string;
      rectification: string;
      erasure: string;
      restriction: string;
      portability: string;
      objection: string;
      withdraw: string;
    };

    consent: string;
    submit: string;
  };
}

/* ============================================================
   SITEMAP PAGE
============================================================ */
export interface SitemapSection {
  title: string;
  home: string;
  about: string;
  projects: string;
  contact: string;
  privacy: string;
  terms: string;
  cookie: string;
  sitemap: string;
  xml: string;
  services: string;
}

/* ============================================================
   PROJECTS PAGE
============================================================ */
export interface ProjectsSection {
  title: string;
  subtitle: string;

  labels: {
    exploreServices: string;
    viewPricing: string;
    contact: string;
    contactNote: string;
    futureCases: string;
    futureCasesNote: string;
  };

  essays: {
    web: {
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };

    mobile: {
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };

    integrations: {
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };

    support: {
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };

    packages: {
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };
  };

  /* ---------------- UI TEXTS (NO SEO) ---------------- */
  projectsUi: {
    heroKicker: string;

    integrations: {
      outcomesTitle: string;
    };

    support: {
      quote: string;
      focusTitle: string;
      focusList: string;
    };

    packages: {
      whyTitle: string;
      quote: string;
    };
  };

  /* ---------------- SYSTEM THINKING ---------------- */
  systemThinking: {
    kicker: string;
    title: string;
    body: string;

    principles: Array<{
      title: string;
      description: string;
    }>;
  };
}

/* ============================================================
   TERMS OF SERVICE — TYPES (FINAL)
============================================================ */

/** Базовая секция */
export interface TermsSectionItemBase {
  title: string;
}

/** Текстовая секция */
export interface TermsSectionText extends TermsSectionItemBase {
  text: string;
}

/** Секция со списком */
export interface TermsSectionList extends TermsSectionItemBase {
  list: string[];
}

/**
 * Универсальная секция
 * может содержать:
 * - только text
 * - только list
 * - text + list (на будущее)
 */
export interface TermsSectionFull extends TermsSectionItemBase {
  text?: string;
  list?: string[];
}

/** Итоговый тип секции */
export type TermsSection =
  | TermsSectionText
  | TermsSectionList
  | TermsSectionFull;

/* ============================================================
   TERMS DICTIONARY
============================================================ */

export interface TermsDictionary {
  /** Заголовок страницы */
  title: string;

  /** SEO / description */
  description: string;

  /**
   * Юридическая формулировка принятия условий
   * Используется в:
   * - footer
   * - cookie banner
   * - click-wrap
   */
  acceptance: string;

  /** Лейбл "Last updated" */
  lastUpdated: string;

  /** Основные секции */
  sections: Record<string, TermsSection>;
}

/* ============================================================
   BLOG SECTION
============================================================ */
export interface BlogSectionDictionary {
  all: string;
  categories: string;
  open: string;
  minutes: string;

  allTags: string;
  description: string;

  searchPlaceholder: string;
  noResults: string;
  clearSearch: string;

  archive: string;
  archiveHint: string;
  archiveByYear: string;
  year: string;
  years: string;

  emptyCategory: string;
  emptyTag: string;
  emptyArchive: string;

  backToBlog: string;
  read: string;

  articlesLower: string;
}

/* ============================================================
   ABOUT PAGE — SHARED TYPES
============================================================ */
export interface AboutTextBlock {
  title: string;
  text: string;
}

export interface AboutPrinciplesSection {
  title: string;
  items: string[];
}

/* ============================================================
   MAIN DICTIONARY STRUCTURE
============================================================ */
export interface Dictionary {
  home: {
    title: string;
    subtitle: string;
    cta: string;
  };

  nav: Record<string, string> & {
  home: string;
  services: string;
  blog: string;
  about: string;
  contact: string;
  projects: string;
  // Legal
  privacy: string;
  "cookie-policy": string;
  terms: string;
};

  stats: {
  engineering: string;
  architecture: string;
  process: string;
  support: string;
};

  about: {
    title: string;
    intro: string;
    sections: {
      approach: AboutTextBlock;
      services: AboutTextBlock;
      engineering: AboutTextBlock;
      partnership: AboutTextBlock;
      global: AboutTextBlock;

      principles?: AboutPrinciplesSection;

      whyUs: {
        title: string;
        items: string[];
      };

      cta: {
        title: string;
        text: string;
      };
    };
  };

  aboutPreview: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };

  services: ServicesSection;
  servicesSeo?: ServicesSeoSection;

  /** Item-level SEO (Layer 3) */
  servicesItemsSeo?: ServicesItemsSeo;

  servicesUi: ServicesUiSection;
  servicesItemsUi?: ServicesItemsUiSection;

  pricingUi: PricingUiSection;

  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
  };

  footer: FooterSection;

  notFound: NotFoundSection;

  gdpr: GDPRSection;

  cookiePolicy: CookiePolicySection;

  privacyPolicy: PrivacyPolicySection;

  sitemap: SitemapSection;

  projects: ProjectsSection;

  terms: TermsDictionary;

  blog: BlogSectionDictionary;

  privacyRequest: PrivacyRequestSection;
}
