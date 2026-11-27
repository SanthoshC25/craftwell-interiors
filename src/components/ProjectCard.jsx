import React from 'react';

export default function ProjectCard({ project, onSelect, onOpenLightbox }) {
  return (
    <div className="cw-project-card">
      <div className="cw-project-thumb">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
        />
        {onOpenLightbox && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(project.coverImage, project.title);
            }}
            className="position-absolute top-0 end-0 m-3 text-white bg-dark p-2 rounded-circle border-0 d-flex align-items-center justify-content-center shadow"
            style={{ width: 38, height: 38, zIndex: 5, opacity: 0.85 }}
            aria-label="View Fullscreen"
          >
            <i className="bi bi-arrows-fullscreen small"></i>
          </button>
        )}
      </div>

      <div className="cw-project-info">
        <div>
          <span className="cw-project-cat">{project.categoryLabel}</span>
          <h3
            className="cw-project-name"
            onClick={() => onSelect(project.id)}
          >
            {project.title}
          </h3>
          <span className="cw-project-loc">
            <i className="bi bi-geo-alt me-1 text-warning"></i>
            {project.location}
          </span>
        </div>

        <button
          onClick={() => onSelect(project.id)}
          className="cw-project-action-pill"
          aria-label={`View ${project.title}`}
        >
          <i className="bi bi-arrow-up-right fs-6"></i>
        </button>
      </div>
    </div>
  );
}
