// src/types/project.ts

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPreview {
  id: number;

  title: string;
  slug: string;
  excerpt: string;

  cover: string | null;

  industry?: string;
  featured?: boolean;

  // ✅ SEO / meta
  publishedAt?: string;
  updatedAt?: string;
}

export interface ProjectFull extends ProjectPreview {
  content?: string;

  gallery?: string[];

  services?: string[];
  stack?: string[];

  results?: ProjectMetric[];
}
