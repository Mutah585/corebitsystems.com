"use client";

import type { ProjectPreview } from "@/types/project";
import ProjectCard from "@/components/projects/ProjectCard";

interface ProjectsGridProps {
  projects: ProjectPreview[];
  lang: string;
}

export default function ProjectsGrid({ projects, lang }: ProjectsGridProps) {
  return (
    <section
      aria-labelledby="projects-grid-heading"
      className="mt-10 mb-16"
    >
      <h2 id="projects-grid-heading" className="sr-only">
        Projects
      </h2>

      <div
        className="
          grid gap-6
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            lang={lang}
            revealDelay={index * 40}
          />
        ))}
      </div>
    </section>
  );
}
