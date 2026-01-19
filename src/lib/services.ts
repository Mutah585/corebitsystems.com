// src/lib/services.ts
/* ---------- Types ---------- */

export type ServiceSlug =
  | "web-development"
  | "mobile-apps"
  | "support-maintenance"
  | "it-integrations"
  | "packages";

export type ServiceItemKey =
  // Web
  | "landing-1-page"
  | "corporate-site-up-to-5-pages"
  | "online-store"
  // Integrations
  | "crm-integration"
  | "api-integration"
  | "process-automation"
  // Support
  | "site-technical-support"
  | "hosting-administration"
  | "sla-support-priority"
  // Mobile
  | "mvp-app"
  | "corporate-app"
  | "ecommerce-service-app"
  | "custom-solution"
  // Packages
  | "start"
  | "business"
  | "enterprise"
  | "mobile";

export interface ServiceItem {
  name: ServiceItemKey;
  details?: string[];
}

/* ---------- Price ---------- */
export interface PriceValue {
  amount: number;
  currency: "EUR";
  period?: "month";
}
export interface PricingCategory {
  category: string;
  items: ServiceItem[];
}

export interface ServiceData {
  title: string;
  description: string;
  pricing: PricingCategory[];
}

export interface ServiceItemDetails {
  title: string;
  description: string;
  price: PriceValue;
  benefits?: string[];
  deliverables?: string[];
}

/* ---------- Helpers ---------- */

export function slugifyItem(input: string): string {
  return input;
}

/* ---------- Catalog (category pages) ---------- */

export const servicesData: Record<ServiceSlug, ServiceData> = {
  "web-development": {
    title: "Web Development",
    description:
      "High-performance websites and e-commerce platforms engineered for conversion, speed and trust.",
    pricing: [
      {
        category: "Web",
        items: [
          {
            name: "landing-1-page",
            details: ["1 page", "Fast turnaround", "Basic SEO setup"],
          },
          {
            name: "corporate-site-up-to-5-pages",
            details: [
              "Up to 5 pages",
              "Brand-aligned design",
              "Essential integrations",
            ],
          },
          {
            name: "online-store",
            details: [
              "Product catalog",
              "Payments & shipping",
              "Optimized checkout",
            ],
          },
        ],
      },
    ],
  },

  "mobile-apps": {
    title: "Mobile Applications",
    description:
      "Modern, scalable mobile apps for iOS and Android — designed for performance, usability and growth.",
    pricing: [
      {
        category: "Mobile",
        items: [
          {
            name: "mvp-app",
            details: ["MVP build", "Rapid release", "Essential screens"],
          },
          {
            name: "corporate-app",
            details: [
              "Roles & permissions",
              "Dashboards",
              "Internal workflows",
            ],
          },
          {
            name: "ecommerce-service-app",
            details: ["Catalog & search", "Orders & payments", "Notifications"],
          },
          {
            name: "custom-solution",
            details: [
              "Custom architecture",
              "Special integrations",
              "High scalability",
            ],
          },
        ],
      },
    ],
  },

  "support-maintenance": {
    title: "Support & Maintenance",
    description:
      "Reliable technical support for websites, apps and infrastructure — ensuring uptime, speed and security.",
    pricing: [
      {
        category: "Support",
        items: [
          {
            name: "site-technical-support",
            details: ["Monitoring", "Bug fixes", "Performance optimization"],
          },
          {
            name: "hosting-administration",
            details: ["Server setup", "Backups", "Security updates"],
          },
          {
            name: "sla-support-priority",
            details: [
              "SLA agreement",
              "Priority queue",
              "24/7 communication channel",
            ],
          },
        ],
      },
    ],
  },

  "it-integrations": {
    title: "IT Integrations",
    description:
      "Advanced CRM, API and automation solutions to streamline operations and accelerate business growth.",
    pricing: [
      {
        category: "Integrations",
        items: [
          {
            name: "crm-integration",
            details: ["CRM sync", "Pipeline setup", "Reports & analytics"],
          },
          {
            name: "api-integration",
            details: ["External services", "Payment systems", "Logging"],
          },
          {
            name: "process-automation",
            details: ["Automation flows", "Webhooks", "Schedulers"],
          },
        ],
      },
    ],
  },

  packages: {
    title: "Service Packages",
    description:
      "Turn-key bundles crafted for startups, businesses and enterprise-level organizations.",
    pricing: [
      {
        category: "Packages",
        items: [
          {
            name: "start",
            details: ["Fast launch", "Basic website", "Light support"],
          },
          {
            name: "business",
            details: ["Corporate site", "Integrations", "Continuous support"],
          },
          {
            name: "enterprise",
            details: ["Complex architecture", "Advanced security", "SLA"],
          },
          {
            name: "mobile",
            details: ["App launch", "Store publishing", "Analytics"],
          },
        ],
      },
    ],
  },
};

/* ---------- Item details (item pages) ---------- */

export const serviceItemsData: Record<
  ServiceSlug,
  Partial<Record<ServiceItemKey, ServiceItemDetails>>
> = {
  "web-development": {
    "landing-1-page": {
      title: "Landing Page (1 page)",
      description:
        "A fast, conversion-driven landing page designed to validate your idea or promote a product.",
      price: {
        amount: 2400,
        currency: "EUR",
      },
      benefits: ["Quick launch", "High conversion focus", "Easy maintenance"],
      deliverables: [
        "UI/UX design",
        "Fully responsive layout",
        "Basic SEO setup",
      ],
    },

    "corporate-site-up-to-5-pages": {
      title: "Corporate Website (up to 5 pages)",
      description:
        "A structured, professional website conveying trust, clarity and brand identity.",
      price: {
        amount: 5800,
        currency: "EUR",
      },
      benefits: ["Brand authority", "Clear navigation", "Future scalability"],
      deliverables: [
        "Home, About, Services, Contacts",
        "Responsive design",
        "Analytics & tracking",
      ],
    },

    "online-store": {
      title: "Online Store",
      description:
        "A scalable e-commerce solution with product catalog, checkout and integrated payments.",
      price: {
        amount: 10500,
        currency: "EUR",
      },
      benefits: ["Online sales", "Optimized customer flow", "Integrations"],
      deliverables: [
        "Product catalog",
        "Shopping cart & checkout",
        "Payments, shipping, notifications",
      ],
    },
  },

  "mobile-apps": {
    "mvp-app": {
      title: "MVP App",
      description:
        "A minimum viable product designed to validate an idea with controlled scope.",
      price: {
        amount: 11500,
        currency: "EUR",
      },
      benefits: ["Fast validation", "Controlled scope", "Lower risk"],
      deliverables: [
        "Core screens",
        "Base architecture",
        "Analytics readiness",
      ],
    },

    "corporate-app": {
      title: "Corporate App",
      description:
        "A tailored mobile app supporting internal processes and secure workflows.",
      price: {
        amount: 14000,
        currency: "EUR",
      },
      benefits: ["Roles & access", "Analytics", "Integrations"],
      deliverables: [
        "Accounts & permissions",
        "Dashboards",
        "System integration",
      ],
    },

    "ecommerce-service-app": {
      title: "E-commerce / Service App",
      description:
        "A mobile application for commerce, bookings or service-based business models.",
      price: {
        amount: 20000,
        currency: "EUR",
      },
      benefits: ["Catalog", "Orders & payments", "Push notifications"],
      deliverables: ["Catalog UI", "Order flow", "Analytics & push"],
    },

    "custom-solution": {
      title: "Custom Mobile Solution",
      description:
        "A fully custom-built mobile application designed for complex business logic and scale.",
      price: {
        amount: 28000,
        currency: "EUR",
      },
      benefits: ["Flexibility", "Scalability", "Advanced integrations"],
      deliverables: [
        "Technical architecture",
        "Custom modules",
        "DevOps & security setup",
      ],
    },
  },

  "support-maintenance": {
    "site-technical-support": {
      title: "Technical Website Support",
      description:
        "Ongoing technical support ensuring stability, performance and predictable operation.",
      price: {
        amount: 500,
        currency: "EUR",
        period: "month",
      },
      benefits: ["Stability", "Fast fixes", "Performance improvements"],
      deliverables: ["Monitoring", "Updates", "Performance tuning"],
    },

    "hosting-administration": {
      title: "Hosting Administration",
      description: "Server management, backups and security upkeep.",
      price: {
        amount: 500,
        currency: "EUR",
        period: "month",
      },
      benefits: ["Reliability", "Predictable workflow", "Security"],
      deliverables: [
        "Environment setup",
        "Backup routines",
        "Security updates",
      ],
    },

    "sla-support-priority": {
      title: "SLA + Priority Support",
      description:
        "Guaranteed response times and priority handling for mission-critical systems.",
      price: {
        amount: 900,
        currency: "EUR",
        period: "month",
      },
      benefits: ["Priority queue", "SLA guarantees", "24/7 escalation"],
      deliverables: [
        "SLA contract",
        "Priority pipeline",
        "Dedicated contact channel",
      ],
    },
  },

  "it-integrations": {
    "crm-integration": {
      title: "CRM Integration",
      description:
        "CRM integration enabling automation, pipeline visibility and reporting.",
      price: {
        amount: 4500,
        currency: "EUR",
      },
      benefits: ["Sync", "Automation", "Reporting"],
      deliverables: [
        "CRM connection",
        "Pipeline setup",
        "Custom fields & reports",
      ],
    },

    "api-integration": {
      title: "API Integration",
      description:
        "Stable integration with external APIs, payment providers or services.",
      price: {
        amount: 5000,
        currency: "EUR",
      },
      benefits: ["Extensibility", "Stable data exchange", "Logging"],
      deliverables: ["API integration", "Error handling", "Monitoring & logs"],
    },

    "process-automation": {
      title: "Process Automation",
      description:
        "Automation workflows designed to remove manual work and reduce operational risk.",
      price: {
        amount: 5500,
        currency: "EUR",
      },
      benefits: ["Speed", "Lower human error", "Operational clarity"],
      deliverables: ["Automation scenarios", "Webhooks", "Task schedulers"],
    },
  },

  packages: {
    start: {
      title: "Start Package",
      description:
        "A controlled entry package for launching a digital presence safely.",
      price: {
        amount: 2500,
        currency: "EUR",
      },
      benefits: ["Short timelines", "Controlled scope", "Clear ownership"],
      deliverables: ["Basic website", "Core content", "Initial setup"],
    },

    business: {
      title: "Business Package",
      description:
        "A stable foundation for growing companies with integrations and support.",
      price: {
        amount: 6500,
        currency: "EUR",
      },
      benefits: ["Integrations", "Scalable base", "Predictable delivery"],
      deliverables: ["Corporate website", "Integrations", "Maintenance"],
    },

    enterprise: {
      title: "Enterprise Package",
      description:
        "Enterprise-grade solutions with advanced security, scalability and SLA.",
      price: {
        amount: 15000,
        currency: "EUR",
      },
      benefits: ["Architecture", "Security", "Operational guarantees"],
      deliverables: ["System design", "Security layers", "SLA support"],
    },

    mobile: {
      title: "Mobile Package",
      description:
        "A complete mobile delivery package with analytics and publishing support.",
      price: {
        amount: 11500,
        currency: "EUR",
      },
      benefits: ["Publishing", "Analytics", "Operational readiness"],
      deliverables: ["Mobile app", "Store publishing", "Analytics setup"],
    },
  },
};


/* ---------- API ---------- */

export function getServiceItemsMap(
  slug: ServiceSlug
): Record<ServiceItemKey, true> | null {
  const entries = serviceItemsData[slug];
  if (!entries) return null;
  return Object.keys(entries).reduce((acc, key) => {
    acc[key as ServiceItemKey] = true;
    return acc;
  }, {} as Record<ServiceItemKey, true>);
}

export function getServiceItem(
  slug: ServiceSlug,
  key: ServiceItemKey
): ServiceItemDetails | null {
  const entries = serviceItemsData[slug];
  if (!entries) return null;
  return (entries[key] as ServiceItemDetails) ?? null;
}
