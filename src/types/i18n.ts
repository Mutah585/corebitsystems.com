import type { ServiceSlug, ServiceItemKey } from "@/lib/services";

export interface ServicesSection {
  title?: string;
  subtitle?: string;
  pricingTitle: string;
  learnMore: string;
  welcomeBack?: string;
  servicesVisited?: string;
  getInTouch?: string;
  contactUs?: string;
  readyToStart?: string;
  web?: string;
  mobile?: string;
  saas?: string;

  // Заголовки и описания категорий услуг по слагам
  serviceTitles: Record<ServiceSlug, string>;
  serviceDescriptions: Record<ServiceSlug, string>;

  // Локализованные названия конкретных сервисов по ключам
  serviceItems: Record<ServiceItemKey, string>;

  // Локализованные детали для каждого item (описание, преимущества, выдачи)
  serviceDetails?: Partial<
    Record<
      ServiceItemKey,
      {
        description?: string;
        benefits?: string[];
        deliverables?: string[];
      }
    >
  >;

  // Локализованные цены для каждого item
  servicePrices?: Partial<Record<ServiceItemKey, string>>;

  // Локализованные подписи UI (например, Цена, Почему это важно...)
  labels?: {
    price: string;
    whyItMatters?: string;
    whatYouGet?: string;
  };
}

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
    services: string;
    about: string;
    projects: string;
    contact: string;
  };
}

export interface Dictionary {
  home: {
    title: string;
    subtitle: string;
    cta?: string;
  };
  stats?: Record<string, string | number>;
  about?: Record<string, string>;
  services?: ServicesSection;
  contact?: Record<string, string>;
  nav?: Record<string, string>;
  footer?: FooterSection;
}