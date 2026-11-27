import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ProjectsPage({ onSelectProject, onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const { projects } = CRAFTWELL_DATA;

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'luxury-villas', label: 'Luxury Villas' },
    { id: 'modern-apartments', label: 'Modern Apartments' },
    { id: 'modular-kitchens', label: 'Modular Kitchens' },
    { id: 'living-spaces', label: 'Living Spaces' },
    { id: 'bedroom-interiors', label: 'Bedroom Interiors' },
    { id: 'commercial-spaces', label: 'Commercial Spaces' }
  ];

  const filteredProjects = projects.filter(p => {
    const matchesCat = activeFilter === 'all' || p.category === activeFilter;
    const matchesSearch = !searchTerm ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="cw-projects-page">
      {/* Modern Banner with Clear Floating Nav Space */}
      <header
        className="cw-inner-page-banner"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80')"
        }}
      >
        <div className="cw-inner-banner-overlay"></div>
        <div className="container cw-inner-banner-content">
          <div className="cw-header-pill-badge">
            <span className="pulse-dot"></span>
            <span>ARCHITECTURAL ARCHIVE & PORTFOLIO</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">Portfolio of Works</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            A curated exhibition of bespoke residences, modern apartments, modular kitchens, and commercial spaces crafted across Kochi and Kerala.
          </p>
        </div>
      </header>

      {/* Modern Pill Filter & Search Bar */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-between align-items-center g-4 mb-5">
            {/* Search Pill Input */}
            <div className="col-lg-4 col-md-5">
              <div className="cw-search-pill-box">
                <i className="bi bi-search cw-search-icon"></i>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="cw-search-pill-input"
                  placeholder="Search by title or location (e.g. Kakkanad, Kochi)..."
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="position-absolute top-50 end-0 translate-middle-y me-3 btn btn-sm p-0 border-0 text-muted"
                  >
                    <i className="bi bi-x-circle-fill"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Pill Filters Bar */}
            <div className="col-lg-8 col-md-7">
              <div className="d-flex justify-content-md-end">
                <div className="cw-filter-pill-bar">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveFilter(cat.id)}
                      className={`cw-filter-pill-btn ${activeFilter === cat.id ? 'active' : ''}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Projects Responsive Grid */}
          <div className="row g-4">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <div key={project.id} className="col-md-6 col-lg-4">
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <div className="p-5 bg-white rounded-4 border mx-auto" style={{ maxWidth: 480 }}>
                  <i className="bi bi-search fs-1 text-muted d-block mb-3"></i>
                  <h4 className="font-serif">No projects match your search</h4>
                  <p className="text-muted small mb-3">Try adjusting your category filter or search keywords.</p>
                  <button
                    onClick={() => { setActiveFilter('all'); setSearchTerm(''); }}
                    className="cw-pill-cta-btn"
                  >
                    <span>Clear Search & Filters</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
