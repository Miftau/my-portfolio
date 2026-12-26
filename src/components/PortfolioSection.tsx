"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

interface PortfolioSectionProps {
  active: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

function projectsIn(category: ProjectFilterCategory) {
  return category === "All"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === category);
}

export default function PortfolioSection({
  active,
  onOpenProject,
}: PortfolioSectionProps) {
  const [category, setCategory] = useState<ProjectFilterCategory>("All");

  return (
    <article hidden={!active}>
      <header className="page-header">
        <h2>Real products, solving real problems</h2>
        <p>
          Healthcare, education, public safety and more. Open any project to see
          what it does, or visit the live site and try it yourself.
        </p>
      </header>

      <div className="filters" role="group" aria-label="Filter projects">
        {PROJECT_CATEGORIES.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item} <span>{projectsIn(item).length}</span>
          </button>
        ))}
      </div>

      <ul className="project-grid">
        {projectsIn(category).map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={onOpenProject}
          />
        ))}
      </ul>

      <section className="closing">
        <div>
          <h3>Could your project be next?</h3>
          <p>Tell me what you need and we&apos;ll work out where to start.</p>
        </div>
        <a href="#contact" className="button button-primary">
          Start a project
        </a>
      </section>
    </article>
  );
}
