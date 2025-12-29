export type ProjectType =
  | "internal"
  | "concept"
  | "demonstration"
  | "client-nda";

export type ProjectStatus =
  | "live"
  | "in-progress"
  | "reference";

export interface ProjectEntry {
  id: string;              // НЕ slug
  type: ProjectType;
  status: ProjectStatus;
  tech: string[];
}

export const projectsData: ProjectEntry[] = [
  {
    id: "corebit",
    type: "internal",
    status: "live",
    tech: [
      "Next.js",
      "TypeScript",
      "i18n",
      "SEO V8",
      "JSON-LD",
      "Security",
    ],
  },
  {
    id: "vexa",
    type: "concept",
    status: "in-progress",
    tech: [
      "Product Architecture",
      "CRM",
      "Automation",
      "Scalable Systems",
    ],
  },
  {
    id: "demo-ecommerce",
    type: "demonstration",
    status: "reference",
    tech: [
      "E-commerce",
      "Payments",
      "Admin Panel",
      "Performance",
    ],
  },
  {
    id: "demo-corporate",
    type: "demonstration",
    status: "reference",
    tech: [
      "Corporate Website",
      "SEO-first",
      "Multi-language",
      "Accessibility",
    ],
  },
];
