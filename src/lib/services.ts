// src/lib/services.ts
/* ---------- Types ---------- */

export type ServiceSlug =
  | "web-development"
  | "mobile-apps"
  | "support-maintenance"
  | "it-integrations"
  | "packages"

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
  | "mobile"

export interface ServiceItem {
  name: ServiceItemKey
  price: string
  details?: string[]
}

export interface PricingCategory {
  category: string
  items: ServiceItem[]
}

export interface ServiceData {
  title: string
  description: string
  pricing: PricingCategory[]
}

export interface ServiceItemDetails {
  title: string
  description: string
  price: string
  benefits?: string[]
  deliverables?: string[]
}

/* ---------- Helpers ---------- */

export function slugifyItem(input: string): string {
  return input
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
            price: "from €1,500",
            details: ["1 page", "Fast turnaround", "Basic SEO setup"]
          },
          {
            name: "corporate-site-up-to-5-pages",
            price: "from €3,500",
            details: ["Up to 5 pages", "Brand-aligned design", "Essential integrations"]
          },
          {
            name: "online-store",
            price: "from €6,500",
            details: ["Product catalog", "Payments & shipping", "Optimized checkout"]
          }
        ]
      }
    ]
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
            price: "from €6,000",
            details: ["MVP build", "Rapid release", "Essential screens"]
          },
          {
            name: "corporate-app",
            price: "from €12,000",
            details: ["Roles & permissions", "Dashboards", "Internal workflows"]
          },
          {
            name: "ecommerce-service-app",
            price: "from €18,000",
            details: ["Catalog & search", "Orders & payments", "Notifications"]
          },
          {
            name: "custom-solution",
            price: "from €25,000",
            details: ["Custom architecture", "Special integrations", "High scalability"]
          }
        ]
      }
    ]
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
            price: "from €400/month",
            details: ["Monitoring", "Bug fixes", "Performance optimization"]
          },
          {
            name: "hosting-administration",
            price: "from €300/month",
            details: ["Server setup", "Backups", "Security updates"]
          },
          {
            name: "sla-support-priority",
            price: "from €800/month",
            details: ["SLA agreement", "Priority queue", "24/7 communication channel"]
          }
        ]
      }
    ]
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
            price: "from €2,500",
            details: ["CRM sync", "Pipeline setup", "Reports & analytics"]
          },
          {
            name: "api-integration",
            price: "from €3,000",
            details: ["External services", "Payment systems", "Logging"]
          },
          {
            name: "process-automation",
            price: "from €3,500",
            details: ["Automation flows", "Webhooks", "Schedulers"]
          }
        ]
      }
    ]
  },

  packages: {
    title: "Service Packages",
    description: "Turn-key bundles crafted for startups, businesses and enterprise-level organizations.",
    pricing: [
      {
        category: "Packages",
        items: [
          {
            name: "start",
            price: "from €2,500",
            details: ["Fast launch", "Basic website", "Light support"]
          },
          {
            name: "business",
            price: "from €6,500",
            details: ["Corporate site", "Integrations", "Continuous support"]
          },
          {
            name: "enterprise",
            price: "from €15,000",
            details: ["Complex architecture", "Advanced security", "SLA"]
          },
          {
            name: "mobile",
            price: "from €9,000",
            details: ["App launch", "Store publishing", "Analytics"]
          }
        ]
      }
    ]
  }
}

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
      price: "from €1,500",
      benefits: ["Quick launch", "High conversion focus", "Easy maintenance"],
      deliverables: ["UI/UX design", "Fully responsive layout", "Basic SEO setup"]
    },

    "corporate-site-up-to-5-pages": {
      title: "Corporate Website (up to 5 pages)",
      description:
        "A structured, professional website conveying trust, clarity and brand identity.",
      price: "from €3,500",
      benefits: ["Brand authority", "Clear navigation", "Future scalability"],
      deliverables: [
        "Home, About, Services, Contacts",
        "Responsive design",
        "Analytics & tracking"
      ]
    },

    "online-store": {
      title: "Online Store",
      description:
        "A full e-commerce solution with product catalog, checkout and integrated payments.",
      price: "from €6,500",
      benefits: ["Online sales", "Optimized customer flow", "Integrations"],
      deliverables: [
        "Product catalog",
        "Shopping cart & checkout",
        "Payments, shipping, notifications"
      ]
    }
  },

  "mobile-apps": {
    "mvp-app": {
      title: "MVP App",
      description:
        "A minimum viable product designed to test your idea fast and cost-efficiently.",
      price: "from €6,000",
      benefits: ["Fast release", "Hypothesis testing", "Lower costs"],
      deliverables: ["Core screens", "Base architecture", "App store publishing"]
    },

    "corporate-app": {
      title: "Corporate App",
      description: "A tailored app for internal processes, employee workflows and reporting.",
      price: "from €12,000",
      benefits: ["Roles & access", "Analytics", "Integrations"],
      deliverables: ["Accounts & permissions", "Dashboards", "System integration"]
    },

    "ecommerce-service-app": {
      title: "E-commerce / Service App",
      description: "A mobile solution for commerce, service booking or catalog-based businesses.",
      price: "from €18,000",
      benefits: ["Catalog", "Orders & payments", "Push notifications"],
      deliverables: ["Catalog UI", "Order flow", "Analytics & push"]
    },

    "custom-solution": {
      title: "Custom Mobile Solution",
      description:
        "A fully custom-built mobile app designed for unique business needs and advanced scaling.",
      price: "from €25,000",
      benefits: ["Flexibility", "Scalability", "Unique integrations"],
      deliverables: [
        "Technical architecture",
        "Custom modules",
        "DevOps & security setup"
      ]
    }
  },

  "support-maintenance": {
    "site-technical-support": {
      title: "Technical Website Support",
      description: "Continuous monitoring, issue resolution and performance improvements.",
      price: "from €400/month",
      benefits: ["Stability", "Fast fixes", "Speed improvements"],
      deliverables: ["Monitoring", "Updates", "Performance tuning"]
    },

    "hosting-administration": {
      title: "Hosting Administration",
      description: "Server management, backups and security upkeep.",
      price: "from €300/month",
      benefits: ["Reliability", "Predictable workflow", "Security"],
      deliverables: ["Environment setup", "Backup routines", "Security updates"]
    },

    "sla-support-priority": {
      title: "SLA + Priority Support",
      description:
        "Guaranteed response times and a dedicated communication channel for mission-critical operations.",
      price: "from €800/month",
      benefits: ["Priority queue", "SLA guarantees", "24/7 support"],
      deliverables: ["SLA contract", "Priority pipeline", "Dedicated contact channel"]
    }
  },

  "it-integrations": {
    "crm-integration": {
      title: "CRM Integration",
      description: "A complete CRM connection enabling automation, pipeline visibility and insights.",
      price: "from €2,500",
      benefits: ["Sync", "Automation", "Reporting"],
      deliverables: ["CRM connection", "Pipeline setup", "Custom fields & reports"]
    },

    "api-integration": {
      title: "API Integration",
      description: "Integration with external APIs, payment providers or service platforms.",
      price: "from €3,000",
      benefits: ["Extensibility", "Stable data exchange", "Logging"],
      deliverables: ["API integration", "Error handling", "Monitoring & logs"]
    },

    "process-automation": {
      title: "Process Automation",
      description:
        "Automation workflows that reduce manual tasks and streamline internal operations.",
      price: "from €3,500",
      benefits: ["Speed", "Less manual work", "Transparency"],
      deliverables: ["Scenarios", "Webhooks", "Task schedulers"]
    }
  },

  packages: {
    start: {
      title: "Start Package",
      description: "A fast and budget-friendly starter pack for launching your digital presence.",
      price: "from €2,500",
      benefits: ["Short timelines", "Cost-efficient", "Simple setup"],
      deliverables: ["Basic website", "Content blocks", "Light support"]
    },

    business: {
      title: "Business Package",
      description: "A complete toolkit for growing companies needing stability and integrations.",
      price: "from €6,500",
      benefits: ["Integrations", "Solid foundation", "Continuous support"],
      deliverables: ["Corporate website", "Integrations", "Maintenance"]
    },

    enterprise: {
      title: "Enterprise Package",
      description: "Advanced enterprise-grade solutions with security, scalability and SLA.",
      price: "from €15,000",
      benefits: ["Scalable architecture", "Security focus", "SLA"],
      deliverables: ["Architecture", "Security layers", "SLA support"]
    },

    mobile: {
      title: "Mobile Package",
      description: "A complete solution for launching your mobile app with analytics and publishing.",
      price: "from €9,000",
      benefits: ["Publishing", "Analytics", "Integrations"],
      deliverables: ["Mobile app", "Store publishing", "Analytics setup"]
    }
  }
}

/* ---------- API ---------- */

export function getServiceItemsMap(
  slug: ServiceSlug
): Record<ServiceItemKey, true> | null {
  const entries = serviceItemsData[slug]
  if (!entries) return null
  return Object.keys(entries).reduce((acc, key) => {
    acc[key as ServiceItemKey] = true
    return acc
  }, {} as Record<ServiceItemKey, true>)
}

export function getServiceItem(
  slug: ServiceSlug,
  key: ServiceItemKey
): ServiceItemDetails | null {
  const entries = serviceItemsData[slug]
  if (!entries) return null
  return (entries[key] as ServiceItemDetails) ?? null
}
