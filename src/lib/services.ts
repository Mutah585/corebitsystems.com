// app/lib/services.ts
export type ServiceItemKey =
  | "landing-1-page"
  | "corporate-site-up-to-5-pages"
  | "online-store"
  | "crm-integration"
  | "api-integration"
  | "process-automation"
  | "site-technical-support"
  | "hosting-administration"
  | "sla-support-priority"
  | "mvp-app"
  | "corporate-app"
  | "ecommerce-service-app"
  | "custom-solution"
  | "start"
  | "business"
  | "enterprise"
  | "mobile";

export type ServiceSlug =
  | "web-development"
  | "it-integrations"
  | "support-maintenance"
  | "mobile-apps"
  | "packages";

export interface ServiceItemData {
  title: string;
  price: string;
  shortName: string;
  description: string;
  benefits?: string[];
  deliverables?: string[];
}

export interface ServiceItemsBySlug {
  [slug: string]: {
    [item: string]: ServiceItemData;
  };
}

/* ---------- servicesData (заголовки + карточки) ---------- */
export const servicesData: Record<
  ServiceSlug,
  {
    title: string;
    description: string;
    pricing: { category: string; items: { name: string; price: string; details?: string[] }[] }[];
  }
> = {
  "web-development": {
    title: "Web Development",
    description: "We create custom, responsive websites tailored to your business needs. From design to launch, we handle it all.",
    pricing: [
      {
        category: "Web Development",
        items: [
          { name: "Landing (1 page)", price: "from 500 €" },
          { name: "Corporate Site (up to 5 pages)", price: "from 1200 €" },
          { name: "Online Store", price: "from 2000 €" },
        ],
      },
    ],
  },
  "it-integrations": {
    title: "IT Integrations",
    description: "Seamless integration solutions to boost your business efficiency.",
    pricing: [
      {
        category: "IT Integrations",
        items: [
          { name: "CRM Integration", price: "from 600 €" },
          { name: "API Integration", price: "from 400 €" },
          { name: "Process Automation", price: "from 800 €" },
        ],
      },
    ],
  },
  "support-maintenance": {
    title: "Support & Maintenance",
    description: "Keep your website running smoothly with our ongoing care services.",
    pricing: [
      {
        category: "Support & Maintenance",
        items: [
          { name: "Site Technical Support", price: "from 100 €/month" },
          { name: "Hosting + Administration", price: "from 50 €/month" },
          { name: "SLA Support (Priority)", price: "from 200 €/month" },
        ],
      },
    ],
  },
  "mobile-apps": {
    title: "Mobile Apps",
    description: "Develop high-quality apps for iOS, Android, and beyond with custom features.",
    pricing: [
      {
        category: "Mobile Applications",
        items: [
          { name: "MVP (Simple App)", price: "from 6000 €" },
          { name: "Corporate App", price: "from 12 000 €" },
          { name: "Ecommerce/Service App", price: "from 18 000 €" },
          { name: "Custom Solution", price: "from 25 000 €" },
        ],
      },
    ],
  },
  packages: {
    title: "Packages",
    description: "All-in-one solutions to kickstart or scale your digital presence.",
    pricing: [
      {
        category: "Packages",
        items: [
          { name: "START", price: "from 600 €", details: ["Landing", "Basic Hosting", "Email (1 account)"] },
          { name: "BUSINESS", price: "from 1500 €", details: ["Corporate Site", "CRM Integration", "Support (100 €/month)"] },
          { name: "ENTERPRISE", price: "from 2500 €", details: ["Online Store", "API Integrations", "SLA Support"] },
          { name: "MOBILE", price: "from 6000 €", details: ["MVP App", "Basic Backend", "Store Publication"] },
        ],
      },
    ],
  },
};

/* ---------- serviceItemsData (детальные страницы) ---------- */
export const serviceItemsData: ServiceItemsBySlug = {
  "web-development": {
    "landing-1-page": {
      shortName: "Landing (1 page)",
      title: "Landing Page (1 page)",
      price: "from 500 €",
      description: "A landing page is a single-page website focused on one goal: conversion. It highlights your offer, reduces distractions, and guides visitors to take action — whether it's a purchase, sign-up, or contact request.",
      benefits: ["Optimized for marketing campaigns and ads", "Fast loading and clean structure", "Clear call-to-action elements"],
      deliverables: ["Design + development", "Basic SEO setup", "Analytics integration (optional)"],
    },
    "corporate-site-up-to-5-pages": {
      shortName: "Corporate Site (up to 5 pages)",
      title: "Corporate Website (up to 5 pages)",
      price: "from 1200 €",
      description: "A corporate website introduces your brand, services, and values. Ideal for companies that need a solid online presence with clear structure and multi-page content.",
      benefits: ["Professional brand presentation", "Structured navigation", "Expandable architecture"],
      deliverables: ["5 core pages (Home, About, Services, Blog/News, Contacts)", "Responsive design and accessibility baseline", "Basic CMS integration (optional)"],
    },
    "online-store": {
      shortName: "Online Store",
      title: "E-commerce Online Store",
      price: "from 2000 €",
      description: "A scalable online store with secure payments, product management, and analytics. Built for performance, conversion, and growth.",
      benefits: ["Secure checkout and payment integrations", "Product catalog and search", "Analytics and conversion tracking"],
      deliverables: ["Product management system", "Checkout flow and order handling", "SEO-ready structure"],
    },
  },

  "it-integrations": {
    "crm-integration": {
      shortName: "CRM Integration",
      title: "CRM Integration",
      price: "from 600 €",
      description: "Integrate your website or systems with CRM to automate lead capture, sync customer data, and streamline sales processes.",
      benefits: ["Automated lead routing", "Unified customer profiles", "Sales pipeline visibility"],
      deliverables: ["Integration setup", "Mapping and sync rules", "Testing and validation"],
    },
    "api-integration": {
      shortName: "API Integration",
      title: "API Integration",
      price: "from 400 €",
      description: "Connect your product with third‑party services via robust API integration. Reliable data exchange and modular architecture.",
      benefits: ["Secure and stable connections", "Scalable design", "Clear error handling"],
      deliverables: ["API client implementation", "Auth and rate limits", "Monitoring hooks"],
    },
    "process-automation": {
      shortName: "Process Automation",
      title: "Process Automation",
      price: "from 800 €",
      description: "Automate routine tasks, reduce manual work, and improve efficiency with custom workflows and integrations.",
      benefits: ["Fewer human errors", "Faster operations", "Better scalability"],
      deliverables: ["Workflow design", "Automation scripts", "Dashboards and alerts"],
    },
  },

  "support-maintenance": {
    "site-technical-support": {
      shortName: "Site Technical Support",
      title: "Website Technical Support",
      price: "from 100 €/month",
      description: "Ongoing technical care, monitoring, and minor updates to keep your website stable, secure, and up‑to‑date.",
      benefits: ["Reduced downtime", "Security updates", "Performance checks"],
      deliverables: ["Monthly maintenance", "Issue resolution", "Status reports"],
    },
    "hosting-administration": {
      shortName: "Hosting + Administration",
      title: "Hosting & Administration",
      price: "from 50 €/month",
      description: "Reliable hosting setup and server administration to ensure uptime, backups, and security best practices.",
      benefits: ["Stable environment", "Regular backups", "Security hardening"],
      deliverables: ["Server setup", "Monitoring and alerts", "Backup strategy"],
    },
    "sla-support-priority": {
      shortName: "SLA Support (Priority)",
      title: "SLA Priority Support",
      price: "from 200 €/month",
      description: "Priority response times and guaranteed SLAs for critical issues. Ideal for businesses requiring rapid support.",
      benefits: ["Guaranteed response times", "Escalation paths", "Incident management"],
      deliverables: ["SLA policy", "Dedicated channel", "Incident reporting"],
    },
  },

  "mobile-apps": {
    "mvp-app": {
      shortName: "MVP (Simple App)",
      title: "MVP Mobile App",
      price: "from 6000 €",
      description: "Build a minimum viable product to validate your idea quickly. Balanced scope with essential features.",
      benefits: ["Fast time‑to‑market", "Focused scope", "User feedback loops"],
      deliverables: ["Core features", "Basic backend", "App store publication (optional)"],
    },
    "corporate-app": {
      shortName: "Corporate App",
      title: "Corporate Mobile App",
      price: "from 12 000 €",
      description: "A robust mobile app tailored for internal processes, employee communication, or client services.",
      benefits: ["Secure access", "Role‑based features", "Scalable backend"],
      deliverables: ["Custom features", "Integration layer", "Deployment and monitoring"],
    },
    "ecommerce-service-app": {
      shortName: "E‑commerce/Service App",
      title: "E‑commerce / Service Mobile App",
      price: "from 18 000 €",
      description: "A full‑featured mobile app for selling products or delivering services with payments, catalogs, and notifications.",
      benefits: ["Payments and orders", "Catalog and search", "Push notifications"],
      deliverables: ["Product/service modules", "Payment gateway", "Analytics"],
    },
    "custom-solution": {
      shortName: "Custom Solution",
      title: "Custom Mobile Solution",
      price: "from 25 000 €",
      description: "A fully custom mobile solution tailored to unique business needs, architecture, and performance requirements.",
      benefits: ["Full customization", "Scalable architecture", "Long‑term support"],
      deliverables: ["Discovery and design", "Development", "Release and maintenance"],
    },
  },

  packages: {
    start: {
      shortName: "START",
      title: "START Package",
      price: "from 600 €",
      description: "Kickstart your digital presence with a focused bundle ideal for small projects and first launches.",
      benefits: ["Fast setup", "Essential features", "Cost‑effective"],
      deliverables: ["Landing", "Basic hosting", "Email (1 account)"],
    },
    business: {
      shortName: "BUSINESS",
      title: "BUSINESS Package",
      price: "from 1500 €",
      description: "A balanced package for growing companies: web presence, CRM integration, and ongoing support.",
      benefits: ["Growth‑ready", "Workflow automation", "Support included"],
      deliverables: ["Corporate Site", "CRM Integration", "Support (100 €/month)"],
    },
    enterprise: {
      shortName: "ENTERPRISE",
      title: "ENTERPRISE Package",
      price: "from 2500 €",
      description: "All‑in‑one solution for larger businesses with e‑commerce and integrations, backed by SLA support.",
      benefits: ["Scalable commerce", "API ecosystem", "Priority support"],
      deliverables: ["Online Store", "API Integrations", "SLA Support"],
    },
    mobile: {
      shortName: "MOBILE",
      title: "MOBILE Package",
      price: "from 6000 €",
      description: "Start your mobile journey with an MVP, a basic backend, and optional publication to stores.",
      benefits: ["Mobile‑first", "Rapid validation", "Foundation for scale"],
      deliverables: ["MVP App", "Basic Backend", "Store Publication"],
    },
  },
};

/* ---------- УЛУЧШЕННЫЙ slugifyItem ---------- */
export function slugifyItem(name: string): ServiceItemKey {
  return name
    .toLowerCase()
    .replace(/e-commerce/g, "ecommerce")   // ← Убираем "e-" из "e-commerce"
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/\//g, "-")
    .replace(/\s+/g, "-")
    .replace(/[()]/g, "")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-") as ServiceItemKey;
}

export function getServiceItemsMap(slug: string): ServiceItemsBySlug[string] | undefined {
  return serviceItemsData[slug as keyof typeof serviceItemsData];
}

export function getServiceItem(slug: string, item: string): ServiceItemData | null {
  const map = getServiceItemsMap(slug);
  if (!map) return null;
  return map[item as ServiceItemKey] ?? null;
}