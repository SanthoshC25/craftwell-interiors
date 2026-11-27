import React from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ProjectDetailPage({ projectId, onSelectProject, onNavigate, onOpenLightbox }) {
  const { projects } = CRAFTWELL_DATA;
  const project = projects.find(p => p.id === projectId) || projects[0];

  const relatedProjects = projects.filter(p => p.id !== project.id).slice(0, 3);

  return (
    <div className="cw-project-detail-page">
      {/* Modern Banner with Clear Floating Nav Space */}
      <header
        className="cw-inner-page-banner"
        style={{
          backgroundImage: `url('${project.coverImage}')`
        }}
      >
        <div className="cw-inner-banner-overlay"></div>
        <div className="container cw-inner-banner-content">
          <div className="cw-header-pill-badge">
            <span className="pulse-dot"></span>
            <span>{project.categoryLabel} &bull; {project.location}</span>
          </div>
          <h1 className="cw-display-1 text-white mb-2">{project.title}</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            {project.shortDesc}
          </p>
        </div>
      </header>

      {/* Meta Specs Strip */}
      <section className="py-4 bg-white border-bottom shadow-sm">
        <div className="container">
          <div className="row g-4 text-center text-md-start">
            <div className="col-6 col-md-3 border-end">
              <small className="text-muted text-uppercase d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>Total Area</small>
              <strong className="fs-5 font-serif text-dark">{project.area}</strong>
            </div>
            <div className="col-6 col-md-3 border-end">
              <small className="text-muted text-uppercase d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>Completion Year</small>
              <strong className="fs-5 font-serif text-dark">{project.year}</strong>
            </div>
            <div className="col-6 col-md-3 border-end">
              <small className="text-muted text-uppercase d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>Duration</small>
              <strong className="fs-5 font-serif text-dark">{project.duration}</strong>
            </div>
            <div className="col-6 col-md-3">
              <small className="text-muted text-uppercase d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>Client Profile</small>
              <strong className="fs-5 font-serif text-dark">{project.clientType}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Main Showcase & Details */}
      <section className="py-5">
        <div className="container">
          <div className="overflow-hidden shadow-lg mb-5 position-relative" style={{ borderRadius: 28 }}>
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-100 object-fit-cover"
              style={{ maxHeight: '680px' }}
            />
            <button
              onClick={() => onOpenLightbox(project.coverImage, project.title)}
              className="position-absolute bottom-0 end-0 m-4 cw-pill-cta-dark py-2 px-3 small border-0"
            >
              <i className="bi bi-arrows-fullscreen me-1"></i>
              <span>View Fullscreen</span>
            </button>
          </div>

          <div className="row g-5">
            <div className="col-lg-7">
              <span className="cw-section-subtitle">Architectural Narrative</span>
              <h2 className="cw-section-title">The Design Concept</h2>
              <p className="cw-lead">{project.concept}</p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                The layout was completely reconfigured from a fragmented builder plan into an expansive, light-filled progression of spaces. Double-height ceilings were framed with acoustically insulated smoked oak timber slats, while seamless slabs of Roman silver travertine create monolithic continuity between the indoor living volumes and private terrace gardens.
              </p>

              <div className="mt-5">
                <h4 className="font-serif fs-4 mb-3">Material & Finish Palette</h4>
                <div className="d-flex flex-wrap gap-2">
                  {project.materials.map((mat, idx) => (
                    <span key={idx} className="badge rounded-pill bg-light text-dark border p-2 px-3 fw-normal fs-6">
                      <i className="bi bi-circle-fill text-warning me-2" style={{ fontSize: '0.5rem' }}></i>
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="p-4 p-md-5 bg-white border shadow-sm rounded-4">
                <h4 className="font-serif fs-4 mb-3">Scope of Work</h4>
                <ul className="list-unstyled mb-4">
                  {project.scope.map((item, idx) => (
                    <li key={idx} className="mb-2 d-flex align-items-center">
                      <i className="bi bi-check2 text-warning me-2 fs-5"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <hr className="my-4" />

                <h5 className="font-serif fs-5 mb-2">Commission a Similar Project</h5>
                <p className="text-muted small mb-4">
                  Schedule an exclusive spatial consultation to discuss your floor plan and timeline.
                </p>
                <button
                  onClick={() => onNavigate('consultation')}
                  className="cw-pill-cta-btn w-100 justify-content-center py-3"
                >
                  <span>Book Project Consultation</span>
                  <i className="bi bi-arrow-up-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section className="py-5 bg-light border-top">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
            <span className="cw-section-subtitle justify-content-center">Photographic Archive</span>
            <h2 className="cw-section-title">Visual Gallery</h2>
            <p className="text-muted small">Click any photograph to view in high-resolution full-screen mode.</p>
          </div>

          <div className="row g-4">
            {project.gallery.map((imgUrl, idx) => (
              <div key={idx} className="col-md-6">
                <div
                  className="overflow-hidden position-relative shadow-sm"
                  style={{ cursor: 'pointer', height: '420px', borderRadius: 24 }}
                  onClick={() => onOpenLightbox(imgUrl, `${project.title} - View ${idx + 1}`)}
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} View ${idx + 1}`}
                    className="w-100 h-100 object-fit-cover"
                    style={{ transition: 'transform 0.6s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.04)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    loading="lazy"
                  />
                  <div className="position-absolute bottom-0 end-0 m-3 text-white bg-dark p-2 rounded-circle opacity-75">
                    <i className="bi bi-arrows-fullscreen"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-5 my-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="cw-section-subtitle">Further Exploration</span>
              <h2 className="cw-section-title">Related Projects</h2>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="cw-pill-cta-dark d-none d-md-inline-flex"
            >
              <span>View All Works</span>
              <i className="bi bi-arrow-right ms-1"></i>
            </button>
          </div>

          <div className="row g-4">
            {relatedProjects.map((rel) => (
              <div key={rel.id} className="col-md-4">
                <div className="cw-project-card">
                  <div className="cw-project-thumb">
                    <img src={rel.coverImage} alt={rel.title} loading="lazy" />
                  </div>
                  <div className="cw-project-info">
                    <div>
                      <span className="cw-project-cat">{rel.categoryLabel}</span>
                      <h4
                        className="cw-project-name"
                        onClick={() => {
                          onSelectProject(rel.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {rel.title}
                      </h4>
                      <span className="cw-project-loc"><i className="bi bi-geo-alt me-1 text-warning"></i>{rel.location}</span>
                    </div>
                    <button
                      onClick={() => {
                        onSelectProject(rel.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="cw-project-action-pill"
                    >
                      <i className="bi bi-arrow-up-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
