// src/components/projects/ProjectCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";

import type { ProjectPreview } from "@/types/project";

interface ProjectCardProps {
  project: ProjectPreview;
  lang: string;
  revealDelay?: number;
}

export default function ProjectCard({
  project,
  lang,
  revealDelay = 0,
}: ProjectCardProps) {
  return (
    <Link
      href={`/${lang}/projects/${project.slug}`}
      data-reveal
      data-reveal-delay={revealDelay}
      className="
        group relative
        rounded-[28px]
        overflow-hidden
        bg-white/5
        border border-white/10
        backdrop-blur-md
        transition-all duration-300
        hover:border-[#00C2C2]/35
        hover:shadow-[0_0_40px_#00C2C220]
      "
    >
      {/* ------------------------------------------------------------
         COVER
      ------------------------------------------------------------ */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            className="
              object-cover
              transition-transform duration-500
              group-hover:scale-[1.04]
            "
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e0e0e] to-[#141414]" />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      </div>

      {/* ------------------------------------------------------------
         CONTENT
      ------------------------------------------------------------ */}
      <div className="relative p-6">
        {project.industry && (
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-2">
            {project.industry}
          </p>
        )}

        <h3
          className="
            text-lg font-semibold tracking-tight text-[#ededed]
            leading-snug
          "
        >
          {project.title}
        </h3>

        <p className="mt-3 text-sm text-[#b9b9b9] leading-relaxed line-clamp-3">
          {project.excerpt}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#00C2C2]">
          <span>View case</span>
          <span
            aria-hidden
            className="
              transition-transform duration-300
              group-hover:translate-x-1
            "
          >
            →
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------
         FEATURED BADGE
      ------------------------------------------------------------ */}
      {project.featured && (
        <div
          className="
            absolute top-4 right-4
            rounded-full px-3 py-1
            text-[11px] font-medium
            bg-[#00C2C2]/15 text-[#00C2C2]
            border border-[#00C2C2]/30
            backdrop-blur-md
          "
        >
          Featured
        </div>
      )}
    </Link>
  );
}
