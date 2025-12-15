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
   SERVICES BLOCK
============================================================ */
export interface ServicesSection {
  title: string;
  subtitle: string;
  pricingTitle: string;
  learnMore: string;
  midCta: string;
  welcomeBack: string;
  servicesVisited: string;
  getInTouch: string;
  contactUs: string;
  readyToStart: string;

  web?: string;
  mobile?: string;
  saas?: string;

  serviceTitles: Record<ServiceSlug, string>;
  serviceDescriptions: Record<ServiceSlug, string>;

  serviceItems: Record<ServiceItemKey, string>;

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

  servicePrices: Partial<Record<ServiceItemKey, string>>;

  labels: {
    price: string;
    whyItMatters: string;
    whatYouGet: string;
  };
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
  sections: {
    whatAreCookies: { title: string; text: string };
    types: {
      title: string;
      essentialTitle: string;
      essential: string;
      analyticalTitle: string;
      analytical: string;
      functionalTitle: string;
      functional: string;
    };
    manage: { title: string; text: string };
    contact: { title: string; text: string };
    updates: { title: string; text: string };
    lastUpdated: string;
  };
}

/* ============================================================
   PRIVACY POLICY PAGE
============================================================ */
export interface PrivacyPolicySection {
  title: string;
  sections: {
    introduction: { title: string; text: string };
    dataCollected: { title: string; items: string[] };
    dataUsage: { title: string; items: string[] };
    dataProtection: { title: string; text: string };
    rights: { title: string; text: string };
    updates: { title: string; text: string };
    lastUpdated: string;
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
    more: string;
    contact: string;
    ready: string;
    writeUs: string;
  };

  demoCases: Record<
    | "corporateSite"
    | "mobileApp"
    | "crmIntegration"
    | "corebitSite"
    | "messenger",
    {
      title: string;
      description: string;
    }
  >;
}

/* ============================================================
   TERMS OF SERVICE PAGE
============================================================ */
export interface TermsSectionItemBase {
  title: string;
}

export interface TermsSectionText extends TermsSectionItemBase {
  text: string;
}

export interface TermsSectionList extends TermsSectionItemBase {
  list: string[];
}

export type TermsSection = TermsSectionText | TermsSectionList;

export interface TermsDictionary {
  title: string;
  description: string;
  lastUpdated: string;
  sections: Record<string, TermsSection>;
}

/* ============================================================
   BLOG SECTION (новая)
============================================================ */
export interface BlogSectionDictionary {
  // Основные надписи
  all: string; // "All articles"
  categories: string; // "Categories"
  open: string; // "Open"
  minutes: string; // "min"

  allTags: string;        // "All tags"
  description: string;   // SEO / description for tags page
  // Поиск
  searchPlaceholder: string; // "Search articles..."
  noResults: string; // "No articles found"
  clearSearch: string; // "Clear search"

  // Архив
  archive: string; // "Archive"
  archiveHint: string; // "Navigate by topic or by publication date"
  archiveByYear: string; // "Archive by year"
  year: string; // "Year"
  years: string; // "Years"

  // Пустые состояния
  emptyCategory: string; // "No articles in this category yet"
  emptyTag: string; // "No articles with this tag yet"
  emptyArchive: string; // "No articles for this year"

  // Навигация и вспомогательные тексты
  backToBlog: string; // "Back to blog"
  read: string; // "Read"

  // 👇 ЭТО У НАС НЕ ХВАТАЛО!
  articlesLower: string; // "articles" (нижний регистр), используется в архиве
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
  };

  stats: {
    projects: string;
    clients: string;
    years: string;
    countries: string;
  };

  about: {
  title: string;
  intro: string;
  sections: {
    approach: {
      title: string;
      text: string;
    };
    services: {
      title: string;
      text: string;
    };
    engineering: {
      title: string;
      text: string;
    };
    partnership: {
      title: string;
      text: string;
    };
    global: {
      title: string;
      text: string;
    };
    whyUs: {
      title: string;
      items: string[];
    };
    cta: {
      title: string;
      text: string;
    };
  };
}
  
  aboutPreview: {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
};

  services: ServicesSection;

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

  /* 👇 ДОБАВЛЕНО — секция блога */
  blog: BlogSectionDictionary;
}
