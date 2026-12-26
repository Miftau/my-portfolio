"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => {
        // Only the backdrop targets the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>

          <img
            className="modal-banner"
            src={project.image}
            alt={project.imageAlt}
          />

          <div className="modal-body">
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="modal-description">{project.description}</p>

            <h3>What it does</h3>
            <ul className="check-list">
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={18} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <ul className="tags" aria-label="Project tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <div className="button-row">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  {project.ctaLabel ?? "Visit live site"}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              <a href="#contact" className="button" onClick={onClose}>
                Build something like this
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
