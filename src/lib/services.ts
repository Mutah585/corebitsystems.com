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
  price: PriceValue;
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
            price: {
              amount: 1500,
              currency: "EUR",
            },
            details: ["1 page", "Fast turnaround", "Basic SEO setup"],
          },
          {
            name: "corporate-site-up-to-5-pages",
            price: {
              amount: 3500,
              currency: "EUR",
            },
            details: [
              "Up to 5 pages",
              "Brand-aligned design",
              "Essential integrations",
            ],
          },
          {
            name: "online-store",
            price: {
              amount: 6500,
              currency: "EUR",
            },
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
            price: {
              amount: 6000,
              currency: "EUR",
            },
            details: ["MVP build", "Rapid release", "Essential screens"],
          },
          {
            name: "corporate-app",
            price: {
              amount: 12000,
              currency: "EUR",
            },
            details: [
              "Roles & permissions",
              "Dashboards",
              "Internal workflows",
            ],
          },
          {
            name: "ecommerce-service-app",
            price: {
              amount: 18000,
              currency: "EUR",
            },
            details: ["Catalog & search", "Orders & payments", "Notifications"],
          },
          {
            name: "custom-solution",
            price: {
              amount: 25000,
              currency: "EUR",
            },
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
            price: {
              amount: 400,
              currency: "EUR",
              period: "month",
            },
            details: ["Monitoring", "Bug fixes", "Performance optimization"],
          },
          {
            name: "hosting-administration",
            price: {
              amount: 300,
              currency: "EUR",
              period: "month",
            },
            details: ["Server setup", "Backups", "Security updates"],
          },
          {
            name: "sla-support-priority",
            price: {
              amount: 800,
              currency: "EUR",
              period: "month",
            },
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
            price: {
              amount: 2500,
              currency: "EUR",
            },
            details: ["CRM sync", "Pipeline setup", "Reports & analytics"],
          },
          {
            name: "api-integration",
            price: {
              amount: 3000,
              currency: "EUR",
            },
            details: ["External services", "Payment systems", "Logging"],
          },
          {
            name: "process-automation",
            price: {
              amount: 3500,
              currency: "EUR",
            },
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
            price: {
              amount: 2500,
              currency: "EUR",
            },
            details: ["Fast launch", "Basic website", "Light support"],
          },
          {
            name: "business",
            price: {
              amount: 6500,
              currency: "EUR",
            },
            details: ["Corporate site", "Integrations", "Continuous support"],
          },
          {
            name: "enterprise",
            price: {
              amount: 15000,
              currency: "EUR",
            },
            details: ["Complex architecture", "Advanced security", "SLA"],
          },
          {
            name: "mobile",
            price: {
              amount: 9000,
              currency: "EUR",
            },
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
        amount: 1500,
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
        amount: 3500,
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
        "A full e-commerce solution with product catalog, checkout and integrated payments.",
      price: {
        amount: 6500,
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
        "A minimum viable product designed to test your idea fast and cost-efficiently.",
      price: {
        amount: 6500,
        currency: "EUR",
      },
      benefits: ["Fast release", "Hypothesis testing", "Lower costs"],
      deliverables: [
        "Core screens",
        "Base architecture",
        "App store publishing",
      ],
    },

    "corporate-app": {
      title: "Corporate App",
      description:
        "A tailored app for internal processes, employee workflows and reporting.",
      price: {
        amount: 12000,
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
        "A mobile solution for commerce, service booking or catalog-based businesses.",
      price: {
        amount: 18000,
        currency: "EUR",
      },
      benefits: ["Catalog", "Orders & payments", "Push notifications"],
      deliverables: ["Catalog UI", "Order flow", "Analytics & push"],
    },

    "custom-solution": {
      title: "Custom Mobile Solution",
      description:
        "A fully custom-built mobile app designed for unique business needs and advanced scaling.",
      price: {
        amount: 25000,
        currency: "EUR",
      },
      benefits: ["Flexibility", "Scalability", "Unique integrations"],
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
        "Continuous monitoring, issue resolution and performance improvements.",
      price: {
        amount: 400,
        currency: "EUR",
        period: "month",
      },
      benefits: ["Stability", "Fast fixes", "Speed improvements"],
      deliverables: ["Monitoring", "Updates", "Performance tuning"],
    },

    "hosting-administration": {
      title: "Hosting Administration",
      description: "Server management, backups and security upkeep.",
      price: {
        amount: 300,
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
        "Guaranteed response times and a dedicated communication channel for mission-critical operations.",
      price: {
        amount: 800,
        currency: "EUR",
        period: "month",
      },
      benefits: ["Priority queue", "SLA guarantees", "24/7 support"],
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
        "A complete CRM connection enabling automation, pipeline visibility and insights.",
      price: {
        amount: 2500,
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
        "Integration with external APIs, payment providers or service platforms.",
      price: {
        amount: 3000,
        currency: "EUR",
      },
      benefits: ["Extensibility", "Stable data exchange", "Logging"],
      deliverables: ["API integration", "Error handling", "Monitoring & logs"],
    },

    "process-automation": {
      title: "Process Automation",
      description:
        "Automation workflows that reduce manual tasks and streamline internal operations.",
      price: {
        amount: 3500,
        currency: "EUR",
      },
      benefits: ["Speed", "Less manual work", "Transparency"],
      deliverables: ["Scenarios", "Webhooks", "Task schedulers"],
    },
  },

  packages: {
    start: {
      title: "Start Package",
      description:
        "A fast and budget-friendly starter pack for launching your digital presence.",
      price: {
        amount: 2500,
        currency: "EUR",
      },
      benefits: ["Short timelines", "Cost-efficient", "Simple setup"],
      deliverables: ["Basic website", "Content blocks", "Light support"],
    },

    business: {
      title: "Business Package",
      description:
        "A complete toolkit for growing companies needing stability and integrations.",
      price: {
        amount: 6500,
        currency: "EUR",
      },
      benefits: ["Integrations", "Solid foundation", "Continuous support"],
      deliverables: ["Corporate website", "Integrations", "Maintenance"],
    },

    enterprise: {
      title: "Enterprise Package",
      description:
        "Advanced enterprise-grade solutions with security, scalability and SLA.",
      price: {
        amount: 15000,
        currency: "EUR",
      },
      benefits: ["Scalable architecture", "Security focus", "SLA"],
      deliverables: ["Architecture", "Security layers", "SLA support"],
    },

    mobile: {
      title: "Mobile Package",
      description:
        "A complete solution for launching your mobile app with analytics and publishing.",
      price: {
        amount: 9000,
        currency: "EUR",
      },
      benefits: ["Publishing", "Analytics", "Integrations"],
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
