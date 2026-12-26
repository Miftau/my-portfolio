import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <li className="project-card">
      <div className="project-img">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        {project.isNew && <span className="badge">New</span>}
      </div>

      <div className="project-body">
        <h3>
          {/* The button's ::after covers the card, so all of it is clickable. */}
          <button
            type="button"
            className="project-open"
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
          >
            {project.title}
          </button>
        </h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-summary">{project.summary}</p>

        <div className="project-actions">
          <span className="project-more" aria-hidden="true">
            View details
          </span>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label={`Open ${project.title} live site in a new tab`}
            >
              Live site
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
