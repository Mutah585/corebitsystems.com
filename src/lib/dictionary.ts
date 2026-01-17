// src/lib/dictionary.ts
import "server-only";

import type { Locale } from "./i18n";
import { defaultLocale } from "./i18n";

import type {
  Dictionary,
  ServicesSeoSection,
  ServicesUiSection,
  ServicesItemsSeo,
  ServicesItemsUiSection,
} from "@/types/i18n";

import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

/* ========================================================================
   DICTIONARY LOADING — Strict Typed, Server-Only, Modular
======================================================================== */

type DictionaryLoader = () => Promise<Dictionary>;

const dictionaries: Record<Locale, DictionaryLoader> = {
  en: () =>
    import("@/dictionaries/en.json").then((m) => m.default as Dictionary),

  ru: () =>
    import("@/dictionaries/ru.json").then((m) => m.default as Dictionary),

  bg: () =>
    import("@/dictionaries/bg.json").then((m) => m.default as Dictionary),
};

/* ========================================================================
   getDictionary — Strong typed, with fallback & server safety
======================================================================== */

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const loader = dictionaries[locale] ?? dictionaries[defaultLocale];
  return loader();
};

/* ========================================================================
   preloadDictionaries — optional warm-up
======================================================================== */

export const preloadDictionaries = (): void => {
  Object.values(dictionaries).forEach((load) => load());
};

/* ========================================================================
   createDictionaryTemplate — STRICT & VALID
======================================================================== */

export function createDictionaryTemplate(): Dictionary {
  return {
    /* =========================
       HOME
    ========================= */
    home: {
      title: "",
      subtitle: "",
      cta: "",
    },

    /* =========================
       NAV
    ========================= */
    nav: {
      home: "",
      services: "",
      blog: "",
      about: "",
      contact: "",
      projects: "",
      privacy: "",
      "cookie-policy": "",
      terms: ""
    },

    /* =========================
       STATS
    ========================= */
    stats: {
      engineering: "",
      architecture: "",
      process: "",
      support: "",
    },

    /* =========================
       ABOUT
    ========================= */
    about: {
      title: "",
      intro: "",
      sections: {
        approach: { title: "", text: "" },
        services: { title: "", text: "" },
        engineering: { title: "", text: "" },
        partnership: { title: "", text: "" },
        global: { title: "", text: "" },

        whyUs: {
          title: "",
          items: [],
        },

        cta: {
          title: "",
          text: "",
        },
      },
    },

    aboutPreview: {
      eyebrow: "",
      title: "",
      text: "",
      cta: "",
    },

    /* =========================
       SERVICES — BRAND (Layer 1)
    ========================= */
    services: {
      title: "",
      subtitle: "",

      /** 🔥 FIX: mandatory intro block */
      intro: {
        seoH1: "",
        whatWeDoLabel: "",
        howWeWorkLabel: "",
        heading: {
          main: "",
          sub: "",
        },
        descriptionPrimary: "",
        descriptionSecondary: "",
        principles: [],
        footerNote: "",
      },

      pricingTitle: "",
      learnMore: "",
      midCta: "",
      welcomeBack: "",
      servicesVisited: "",
      getInTouch: "",
      contactUs: "",
      readyToStart: "",

      serviceTitles: {} as Record<ServiceSlug, string>,
      serviceDescriptions: {} as Record<ServiceSlug, string>,
      serviceItems: {} as Record<ServiceItemKey, string>,

      serviceDetails: {},
      servicePrices: {},

      faq: [],

      labels: {
        price: "",
        whyItMatters: "",
        whatYouGet: "",
      },
    },

    /* =========================
       SERVICES — UI LAYER
    ========================= */
    servicesUi: {
      hero: {
        kicker: "",
        primaryCta: "",
        secondaryCta: "",
        note: "",
        trustChips: [],
      },

      problems: {
        kicker: "",
        title: "",
        subtitle: "",
      },

      process: {
        kicker: "",
        title: "",
        subtitle: "",
        side: {
          kicker: "",
          textBefore: "",
          emphasis: "",
          textAfter: "",
          chips: [],
        },
      },

      useCases: {
        kicker: "",
        title: "",
        subtitle: "",
        itemLabel: "",
        arrow: "",
      },

      outcomes: {
        kicker: "",
        title: "",
        subtitle: "",
        side: {
          kicker: "",
          textBefore: "",
          emphasis: "",
          textAfter: "",
          stats: [],
        },
      },

      why: {
        kicker: "",
        title: "",
        subtitle: "",
        itemLabel: "",
      },

      pricing: {
        kicker: "",
        subtitle: "",
        categoryLabel: "",
        categoryHint: "",
        fallbackCategoryTitles: [],
        fallbackCategoryTitleDefault: "",
        cardArrow: "",
        cardEmptyDetails: "",
        cardFooterLeft: "",
      },

      faq: {
        kicker: "",
        title: "",
        subtitle: "",
        itemLabel: "",
        footerNote: "",
      },

      finalCta: {
        kicker: "",
        note: "",
        primaryCta: "",
        secondaryCta: "",
      },
    },

    /* =========================
       PRICING — UI (shared)
    ========================= */
    pricingUi: {
      from: "",
      perMonth: "",
    },

    /* =========================
       SERVICES — SEO (Layer 2)
    ========================= */
    servicesSeo: {} as ServicesSeoSection,

    /* =========================
       SERVICES — ITEM SEO (Layer 3)
    ========================= */
    servicesItemsSeo: {} as ServicesItemsSeo,

    /* =========================
        SERVICES — ITEM UI (Layer 3)
    ========================= */
    servicesItemsUi: undefined,

    /* =========================
       CONTACT
    ========================= */
    contact: {
      title: "",
      subtitle: "",
      name: "",
      email: "",
      message: "",
      send: "",
      sending: "",
      sent: "",
      error: "",
    },

    /* =========================
       FOOTER
    ========================= */
    footer: {
      rights: "",
      companyDescription: "",
      services: "",
      navigation: "",
      contact: "",
      contactUs: "",
      privacyPolicy: "",
      termsOfService: "",
      cookiePolicy: "",
      sitemap: "",
      replyTime: "",
      termsAcceptance: "",
      servicesList: {
        web: "",
        mobile: "",
        support: "",
        integrations: "",
        packages: "",
      },
      navList: {
        home: "",
        about: "",
        services: "",
        blog: "",
        projects: "",
        contact: "",
      },
    },

    /* =========================
       NOT FOUND
    ========================= */
    notFound: {
      title: "",
      descriptionMeta: "",
      description: "",
      button: "",
    },

    /* =========================
       GDPR
    ========================= */
    gdpr: {
      banner: {
        title: "",
        description: "",
        privacyLink: "",
        cookieLink: "",
        settings: "",
        rejectAll: "",
        acceptAll: "",
        termsAcceptance: "",
      },
      settings: {
        title: "",
        description: "",
        back: "",
        rejectAll: "",
        save: "",
        categories: {
          necessary: {
            title: "",
            alwaysOn: "",
            description: "",
          },
          analytics: {
            title: "",
            description: "",
          },
          marketing: {
            title: "",
            description: "",
          },
          preferences: {
            title: "",
            description: "",
          },
        },
      },
    },

    /* =========================
       COOKIE POLICY
    ========================= */
    cookiePolicy: {
      title: "",
      meta: {
        lastUpdatedLabel: "",
      },
      sections: {
        intro: { text: "" },
        whatAreCookies: {
          title: "",
          text: "",
          bullets: {
            session: "",
            persistent: "",
          },
        },
        whoWeAre: {
          title: "",
          text: "",
          privacyPolicyLinkLabel: "",
        },
        types: {
          title: "",
          necessary: {
            title: "",
            text: "",
            legalBasis: "",
          },
          analytics: {
            title: "",
            text: "",
            examplesTitle: "",
            examples: [],
            legalBasis: "",
          },
          marketing: {
            title: "",
            text: "",
            examplesTitle: "",
            examples: [],
            legalBasis: "",
          },
          preferences: {
            title: "",
            text: "",
            legalBasis: "",
          },
        },
        thirdParty: {
          title: "",
          text: "",
        },
        duration: {
          title: "",
          text: "",
          bullets: {
            session: "",
            persistent: "",
          },
          note: "",
        },
        managing: {
          title: "",
          text: "",
          options: [],
          note: "",
        },
        rights: {
          title: "",
          text: "",
          items: [],
          note: "",
        },
        updates: {
          title: "",
          text: "",
        },
        contact: {
          title: "",
          text: "",
          privacyPolicyLinkLabel: "",
        },
      },
    },

    /* =========================
       PRIVACY POLICY
    ========================= */
    privacyPolicy: {
      title: "",
      sections: {
        introduction: { title: "", text: "" },
        scope: { title: "", text: "" },
        dataCollected: { title: "", items: [] },
        dataUsage: { title: "", items: [] },
        legalBasis: { title: "", items: [] },
        cookies: { title: "", text: "", linkLabel: "" },
        dataSharing: { title: "", text: "" },
        internationalTransfers: { title: "", text: "" },
        dataRetention: { title: "", text: "" },
        security: { title: "", text: "" },
        rights: {
          title: "",
          text: "",
          linkText: "",
          linkLabel: "",
        },
        children: { title: "", text: "" },
        updates: { title: "", text: "" },
        contact: { title: "", text: "" },
        lastUpdated: "",
      },
    },

    /* =========================
       PRIVACY REQUEST
    ========================= */
    privacyRequest: {
      title: "",
      description: "",
      sections: {
        whoCanRequest: { title: "", text: "" },
        requestTypes: { title: "", items: [] },
        howToSubmit: { title: "", text: "" },
        responseTime: { title: "", text: "" },
        identityVerification: { title: "", text: "" },
        contact: { title: "", text: "" },
        lastUpdated: "",
      },
      form: {
        title: "",
        fields: {
          fullName: "",
          email: "",
          requestType: "",
          message: "",
        },
        placeholders: {
          fullName: "",
          email: "",
          requestType: "",
          message: "",
        },
        options: {
          access: "",
          rectification: "",
          erasure: "",
          restriction: "",
          portability: "",
          objection: "",
          withdraw: "",
        },
        consent: "",
        submit: "",
      },
    },

    /* =========================
       SITEMAP
    ========================= */
    sitemap: {
      title: "",
      home: "",
      about: "",
      projects: "",
      contact: "",
      privacy: "",
      terms: "",
      cookie: "",
      sitemap: "",
      xml: "",
      services: "",
    },

    /* =========================
       PROJECTS
    ========================= */
    projects: {
      title: "",
      subtitle: "",

      labels: {
        exploreServices: "",
        viewPricing: "",
        contact: "",
        contactNote: "",
        futureCases: "",
        futureCasesNote: "",
      },

      essays: {
        web: {
          title: "",
          body: "",
          bullets: [],
          cta: "",
        },

        mobile: {
          title: "",
          body: "",
          bullets: [],
          cta: "",
        },

        integrations: {
          title: "",
          body: "",
          bullets: [],
          cta: "",
        },

        support: {
          title: "",
          body: "",
          bullets: [],
          cta: "",
        },

        packages: {
          title: "",
          body: "",
          bullets: [],
          cta: "",
        },
      },

      /* ---------------- UI TEXTS (NO SEO) ---------------- */
      projectsUi: {
        heroKicker: "",

        integrations: {
          outcomesTitle: "",
        },

        support: {
          quote: "",
          focusTitle: "",
          focusList: "",
        },

        packages: {
          whyTitle: "",
          quote: "",
        },
      },

      /* ---------------- SYSTEM THINKING ---------------- */
      systemThinking: {
        kicker: "",
        title: "",
        body: "",
        principles: [
          {
            title: "",
            description: "",
          },
        ],
      },
    },

    /* =========================
       TERMS
    ========================= */
    terms: {
      title: "",
      description: "",
      acceptance: "",
      lastUpdated: "",
      sections: {},
    },

    /* =========================
       BLOG
    ========================= */
    blog: {
      all: "",
      categories: "",
      open: "",
      minutes: "",
      allTags: "",
      description: "",
      searchPlaceholder: "",
      noResults: "",
      clearSearch: "",
      archive: "",
      archiveHint: "",
      archiveByYear: "",
      year: "",
      years: "",
      emptyCategory: "",
      emptyTag: "",
      emptyArchive: "",
      backToBlog: "",
      read: "",
      articlesLower: "",
    },
  };
}
