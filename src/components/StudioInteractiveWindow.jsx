import React, { useState } from 'react';

export default function StudioInteractiveWindow({ onNavigate, onSelectProject }) {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedResidence, setSelectedResidence] = useState('panampilly-nagar-penthouse');

  const residences = {
    'panampilly-nagar-penthouse': {
      name: 'The Panampilly Penthouse',
      shortName: 'Panampilly Penthouse',
      location: 'Panampilly Nagar, Kochi',
      area: '5,400 Sq. Ft.',
      stage: 'Execution & Installation',
      week: 'Day 28 of 45',
      score: '100% QA Score',
      tasks: [
        { id: 1, type: 'False Ceiling', tag: 'Architectural LED', title: 'Recessed Warm Coves', status: 'Queued', color: 'pink' },
        { id: 2, type: 'Modular Kitchen', tag: 'Quartz Island', title: 'Anti-fingerprint Carcass', status: 'Queued', color: 'green' },
        { id: 3, type: 'Living Space', tag: 'Acoustic Wood', title: 'Smoked Oak TV Feature Wall', status: 'In Motion', color: 'bronze' },
        { id: 4, type: 'Curtains & Sheers', tag: 'Window Styling', title: 'Motorized Wave Drapery', status: 'In Motion', color: 'bronze' },
        { id: 5, type: 'Electrical & MEP', tag: 'Lighting Choreography', title: 'Smart Dimmer Integration', status: 'Done', color: 'green' },
        { id: 6, type: 'Premium Painting', tag: 'Royal Emulsion', title: 'Velvet Matt Plaster Finish', status: 'Done', color: 'green' }
      ],
      insight: 'False ceiling completed and approved by client. Custom modular kitchen dispatching from factory for day-30 installation.'
    },
    'vyttila-waterfront-residence': {
      name: 'Villa Serenità Waterfront',
      shortName: 'Vyttila Waterfront',
      location: 'Vyttila, Kochi',
      area: '7,800 Sq. Ft.',
      stage: 'Final White-Glove Handover',
      week: 'Day 42 of 45',
      score: '100% QA Score',
      tasks: [
        { id: 1, type: 'Turnkey Styling', tag: 'Decor', title: 'Curated Linen & Art Pieces', status: 'Queued', color: 'pink' },
        { id: 2, type: 'Designer Wallpapers', tag: 'Imported', title: 'Textured Feature Wall', status: 'In Motion', color: 'bronze' },
        { id: 3, type: 'Dining Space', tag: 'Marble', title: 'Italian Marble Dining Table', status: 'Done', color: 'green' },
        { id: 4, type: 'Master Bedroom', tag: 'Sanctuary', title: 'Floor-to-Ceiling Wardrobes', status: 'Done', color: 'green' }
      ],
      insight: 'Deep sanitization and curtain installation in progress. Handover ceremony scheduled on day 45.'
    },
    'solaris-kakkanad-apartment': {
      name: 'Solaris SmartCity Apartment',
      shortName: 'Kakkanad 3BHK',
      location: 'Kakkanad, Kochi',
      area: '2,400 Sq. Ft.',
      stage: '3D Visualization & Planning',
      week: 'Day 12 of 45',
      score: '99% QA Score',
      tasks: [
        { id: 1, type: '3D Works', tag: 'Photoreal', title: 'Living & Kitchen 4K Renders', status: 'In Motion', color: 'bronze' },
        { id: 2, type: 'Material Box', tag: 'Physical', title: 'Veneer & Acrylic Sample Box', status: 'Queued', color: 'pink' },
        { id: 3, type: 'Floor Planning', tag: 'Blueprints', title: 'Smart Ergonomic Layout Approved', status: 'Done', color: 'green' }
      ],
      insight: 'Client approved 3D virtual walkthrough for the modular kitchen and false ceiling. Commencing precision factory production.'
    }
  };

  const current = residences[selectedResidence];

  return (
    <div className="cw-app-window">
      {/* Window Title Bar */}
      <div className="cw-app-window-header">
        <div className="cw-window-dots">
          <span className="cw-dot red"></span>
          <span className="cw-dot yellow"></span>
          <span className="cw-dot green"></span>
        </div>

        <div className="cw-window-address-pill">
          studio.craftwel.space / active-projects / {selectedResidence}
        </div>

        <div className="d-none d-md-flex align-items-center gap-2 small text-muted">
          <span className="pulse-dot" style={{ width: 6, height: 6 }}></span>
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>LIVE STUDIO DASHBOARD</span>
        </div>
      </div>

      {/* Window Body (3 Columns) */}
      <div className="cw-app-window-body">
        {/* Left Sidebar */}
        <aside className="cw-window-sidebar">
          <div>
            <span className="cw-sidebar-label">WORKSPACE</span>
            <button
              onClick={() => setActiveTab('projects')}
              className={`cw-window-menu-btn ${activeTab === 'projects' ? 'active' : ''}`}
            >
              <i className="bi bi-grid-1x2"></i>
              <span>Active Sites</span>
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`cw-window-menu-btn ${activeTab === 'materials' ? 'active' : ''}`}
            >
              <i className="bi bi-layers"></i>
              <span>Material Lab</span>
            </button>
            <button
              onClick={() => setActiveTab('blueprints')}
              className={`cw-window-menu-btn ${activeTab === 'blueprints' ? 'active' : ''}`}
            >
              <i className="bi bi-compass"></i>
              <span>3D Blueprints</span>
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`cw-window-menu-btn ${activeTab === 'timeline' ? 'active' : ''}`}
            >
              <i className="bi bi-calendar-check"></i>
              <span>Gantt Milestones</span>
            </button>
          </div>

          <div className="cw-sidebar-tag-box mt-4">
            <div className="small fw-semibold text-warning mb-1">
              <i className="bi bi-shield-check me-1"></i>10-Year Warranty
            </div>
            <div style={{ fontSize: '0.72rem', color: '#B8B5B0', lineHeight: '1.4' }}>
              All joinery & Blum mechanisms certified by site supervisors.
            </div>
          </div>
        </aside>

        {/* Center Main Stage */}
        <main className="cw-window-main">
          {/* Header Strip with Project Switcher */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div>
              <div className="d-flex align-items-center gap-2">
                <h3 className="font-serif fs-4 mb-0 text-dark">{current.name}</h3>
                <span className="cw-pill-badge green">{current.score}</span>
              </div>
              <p className="small text-muted mb-0">
                <i className="bi bi-geo-alt me-1 text-warning"></i>{current.location} &bull; {current.area} &bull; <strong>{current.week}</strong>
              </p>
            </div>

            {/* Quick Switcher Pills */}
            <div className="d-flex flex-wrap gap-2">
              {Object.keys(residences).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedResidence(key)}
                  className={`cw-window-tab-btn ${selectedResidence === key ? 'active' : ''}`}
                >
                  <span>{residences[key].shortName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Kanban / Task Motion Grid */}
          <div className="row g-3">
            {/* Queued Column */}
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="cw-dot yellow" style={{ width: 8, height: 8 }}></span>
                <span className="small fw-semibold text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>Queued</span>
              </div>
              {current.tasks.filter(t => t.status === 'Queued').map(task => (
                <div key={task.id} className="cw-interactive-card">
                  <span className="badge bg-light text-dark border mb-2 font-sans" style={{ fontSize: '0.68rem' }}>{task.type}</span>
                  <h5 className="font-serif fs-6 mb-1 text-dark">{task.title}</h5>
                  <small className="text-muted d-block" style={{ fontSize: '0.72rem' }}>{task.tag}</small>
                </div>
              ))}
            </div>

            {/* In Motion Column */}
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="cw-dot green" style={{ width: 8, height: 8 }}></span>
                <span className="small fw-semibold text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>In Motion</span>
              </div>
              {current.tasks.filter(t => t.status === 'In Motion').map(task => (
                <div key={task.id} className="cw-interactive-card selected">
                  <span className="badge bg-warning-subtle text-dark border border-warning mb-2 font-sans" style={{ fontSize: '0.68rem' }}>{task.type}</span>
                  <h5 className="font-serif fs-6 mb-1 text-dark">{task.title}</h5>
                  <small className="text-muted d-block" style={{ fontSize: '0.72rem' }}>{task.tag} &bull; On Site</small>
                </div>
              ))}
            </div>

            {/* Done Column */}
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="cw-dot green" style={{ width: 8, height: 8, backgroundColor: '#2E7D32' }}></span>
                <span className="small fw-semibold text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>Delivered</span>
              </div>
              {current.tasks.filter(t => t.status === 'Done').map(task => (
                <div key={task.id} className="cw-interactive-card" style={{ opacity: 0.9 }}>
                  <span className="badge bg-success-subtle text-success border border-success mb-2 font-sans" style={{ fontSize: '0.68rem' }}>{task.type}</span>
                  <h5 className="font-serif fs-6 mb-1 text-dark text-decoration-line-through">{task.title}</h5>
                  <small className="text-success d-block" style={{ fontSize: '0.72rem' }}>
                    <i className="bi bi-check2 me-1"></i>Verified & Installed
                  </small>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Right Concierge & Actions Column */}
        <aside className="cw-window-right-col">
          <div className="cw-concierge-card">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="cw-brand-symbol" style={{ width: 24, height: 24, fontSize: '0.7rem' }}>
                <i className="bi bi-compass"></i>
              </div>
              <strong className="small text-dark">Craftwel Concierge</strong>
            </div>
            <p className="small text-muted mb-0" style={{ lineHeight: '1.5', fontSize: '0.78rem' }}>
              {current.insight}
            </p>
          </div>

          <div className="cw-concierge-card" style={{ backgroundColor: '#FAF3EA' }}>
            <span className="small fw-semibold text-uppercase text-muted d-block mb-1" style={{ fontSize: '0.68rem' }}>Live Milestones</span>
            <div className="small text-dark fw-medium mb-1">
              <i className="bi bi-check-circle-fill text-success me-1"></i>Phase 04 – Approved
            </div>
            <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
              Weekly video logs uploaded for client review.
            </div>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => onNavigate('consultation')}
              className="cw-pill-cta-btn w-100 justify-content-center py-2"
              style={{ fontSize: '0.78rem' }}
            >
              <span>Book Project Like This</span>
              <i className="bi bi-arrow-up-right"></i>
            </button>
            <button
              onClick={() => onSelectProject(selectedResidence)}
              className="btn btn-sm btn-link text-muted w-100 text-center mt-1 text-decoration-none"
              style={{ fontSize: '0.72rem' }}
            >
              View Full Architectural Specs &rarr;
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
