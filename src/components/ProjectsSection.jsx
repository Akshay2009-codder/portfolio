import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="project">
      <div className="container">
        <h5>— check out my</h5>
        <h2>Key Projects</h2>

        <div className="project-item-container">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="project-box"
              style={{ "--card-accent": project.accent }}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onSelectProject(project);
              }}
            >
              <div className="project-box__top">
                <span className="project-box__badge">{project.badge}</span>
                <div className="project-box__link" onClick={(e) => e.stopPropagation()}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      title="View Source Code"
                    >
                      <Github size={19} />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-box__content">
                <h3>{project.title}</h3>
                <h5>{project.stack}</h5>
              </div>

              <div className="project-box__actions" onClick={(e) => e.stopPropagation()}>
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-direct-btn"
                  >
                    <span>Live</span>
                    <ExternalLink size={14} />
                  </a>
                ) : project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-direct-btn project-direct-btn--ghost"
                  >
                    <span>GitHub</span>
                    <Github size={14} />
                  </a>
                ) : null}
                <button
                  type="button"
                  className="project-details-btn"
                  onClick={() => onSelectProject(project)}
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
