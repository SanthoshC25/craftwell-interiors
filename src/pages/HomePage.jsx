import React, { useState } from 'react';
import HeroThreeScene from '../components/HeroThreeScene';
import StudioInteractiveWindow from '../components/StudioInteractiveWindow';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function HomePage({ onNavigate, onSelectProject, onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const { services, projects, processSteps, pillars, testimonials } = CRAFTWELL_DATA;

  const filteredProjects = activeFilter === 'all'
    ? projects.slice(0, 6)
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="cw-home-page">
      {/* =====================================================================
          CINEMATIC HERO SECTION WITH OSLO-STYLE MODERN LAYOUT & 3D SCENE
          ===================================================================== */}
      <section
        className="position-relative text-white overflow-hidden"
        style={{
          minHeight: '100vh',
          backgroundColor: '#181816',
          paddingTop: '8.5rem',
          paddingBottom: '6rem'
        }}
      >
        {/* Ambient Glows */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '650px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(177, 138, 98, 0.22) 0%, rgba(212, 233, 104, 0.08) 50%, rgba(0, 0, 0, 0) 80%)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
            zIndex: 1
          }}
        ></div>

        {/* Three.js 3D Interactive Architectural Scene */}
        <HeroThreeScene />

        {/* Hero Content Container */}
        <div className="container position-relative" style={{ zIndex: 4 }}>
          {/* Centered Editorial Header */}
          <div className="text-center mx-auto" style={{ maxWidth: 860 }}>
            {/* Top Pill Badges */}
            <div className="d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 rounded-pill" style={{ background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}>
              <span className="pulse-dot"></span>
              <span className="small text-uppercase fw-semibold" style={{ fontSize: '0.72rem', letterSpacing: '0.15em', color: 'var(--cw-brand-amber)' }}>
                PREMIER LUXURY INTERIOR DESIGN FIRM &bull; KOCHI, KERALA
              </span>
            </div>

            {/* Headline */}
            <h1 className="cw-hero-headline mb-3 text-white">
              DESIGNS <span style={{ color: 'var(--cw-brand-amber)', fontStyle: 'italic' }}>That Define You</span>
            </h1>

            {/* Subheading */}
            <p className="fs-5 text-light-50 fw-light mx-auto mb-4" style={{ color: 'var(--cw-accent-beige)', maxWidth: 680, lineHeight: '1.7' }}>
              From concept to creation — we craft interiors that reflect your style and elevate your lifestyle. All-inclusive luxury turnkey interiors delivered with perfection within 45 days.
            </p>

            {/* Oslo-Style Dual Pill Action Buttons */}
            <div className="d-flex flex-wrap gap-3 justify-content-center align-items-center mb-4">
              <button
                onClick={() => onNavigate('consultation')}
                className="cw-pill-cta-btn px-4 py-3"
                style={{ fontSize: '0.925rem' }}
              >
                <span>Get Free Consultation</span>
                <i className="bi bi-arrow-up-right"></i>
              </button>

              <button
                onClick={() => {
                  const windowEl = document.getElementById('studioWindow');
                  if (windowEl) windowEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cw-pill-cta-dark px-4 py-3"
                style={{ fontSize: '0.925rem' }}
              >
                <i className="bi bi-play-circle me-1" style={{ color: 'var(--cw-brand-amber)' }}></i>
                <span>Explore Studio Portal</span>
              </button>
            </div>

            {/* Oslo-Style Social Proof Trust Strip */}
            <div className="cw-trust-strip">
              <span>✦ Over 10 Years of Excellence</span>
              <span className="divider">|</span>
              <span>Delivered within 45 Days</span>
              <span className="divider">|</span>
              <span>100% Quality & Turnkey Execution</span>
              <span className="divider">|</span>
              <span>Kochi, Kerala</span>
            </div>
          </div>

          {/* THE CENTERPIECE: Live Interactive Studio App Window */}
          <div id="studioWindow" className="mt-4" style={{ scrollMarginTop: '120px' }}>
            <StudioInteractiveWindow
              onNavigate={onNavigate}
              onSelectProject={onSelectProject}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          INTRODUCTION & METRICS SECTION
          ===================================================================== */}
      <section className="py-5 my-5" id="introSection">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                  alt="Luxury Living Room Interior Architecture by Craftwel"
                  className="w-100 object-fit-cover shadow-lg"
                  style={{ height: '540px', borderRadius: 28 }}
                />
                <div
                  className="position-absolute bottom-0 end-0 m-4 p-4 text-white shadow-lg d-none d-sm-block"
                  style={{ backgroundColor: 'var(--cw-bg-charcoal)', borderLeft: '3px solid var(--cw-brand-amber)', maxWidth: 260, borderRadius: 20 }}
                >
                  <div className="font-serif fs-1 fw-bold text-white mb-0">10<span style={{ color: 'var(--cw-brand-amber)' }}>+</span></div>
                  <div className="small text-uppercase text-white-50" style={{ letterSpacing: '0.1em' }}>Years in Kochi, Kerala</div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ps-lg-4">
                <span className="cw-section-subtitle">About Craftwel</span>
                <h2 className="cw-section-title">Creating Inspiring Spaces That Reflect Your Vision</h2>
                <p className="cw-lead">
                  We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art. Our team combines creativity, innovation, and functionality to craft interiors that reflect your lifestyle.
                </p>
                <p className="text-muted mb-4" style={{ fontWeight: 300, lineHeight: '1.8' }}>
                  With over 10 years of experience, we have built a strong reputation for excellence, precision, and creativity. Based in Kochi, Kerala, we have successfully completed numerous residential and commercial projects across Kerala, blending local insights with international design trends.
                </p>

                {/* Metrics Grid */}
                <div className="row g-3 pt-2 mb-4">
                  <div className="col-6 col-md-4">
                    <div className="p-3 bg-white" style={{ borderRadius: 18, border: '1px solid rgba(37, 35, 33, 0.08)' }}>
                      <div className="font-serif fs-2 fw-medium text-dark mb-0">10<span style={{ color: 'var(--cw-brand-amber)' }}>+</span></div>
                      <div className="small text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>Years Experience</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-4">
                    <div className="p-3 bg-white" style={{ borderRadius: 18, border: '1px solid rgba(37, 35, 33, 0.08)' }}>
                      <div className="font-serif fs-2 fw-medium text-dark mb-0">45<span style={{ color: 'var(--cw-brand-amber)' }}> Days</span></div>
                      <div className="small text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>Delivery Promise</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="p-3 bg-white" style={{ borderRadius: 18, border: '1px solid rgba(37, 35, 33, 0.08)' }}>
                      <div className="font-serif fs-2 fw-medium text-dark mb-0">450<span style={{ color: 'var(--cw-brand-amber)' }}>+</span></div>
                      <div className="small text-muted text-uppercase" style={{ fontSize: '0.72rem' }}>Homes Transformed</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('about')}
                  className="cw-link-arrow bg-transparent border-0 p-0"
                >
                  <span>Read Our Full Story</span>
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          OUR SERVICES (8 Soft Rounded 3D Tilt Cards)
          ===================================================================== */}
      <section className="py-5 dark-theme" style={{ backgroundColor: 'var(--cw-bg-charcoal)', color: 'var(--cw-text-light)' }} id="servicesSection">
        <div className="container py-lg-4">
          <div className="row justify-content-between align-items-end mb-5">
            <div className="col-lg-7">
              <span className="cw-section-subtitle">Specialized Disciplines</span>
              <h2 className="cw-section-title light">Our Design Services</h2>
              <p className="cw-lead">
                Tailored architectural and interior services designed to elevate every square foot with uncompromising artistry.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <button
                onClick={() => onNavigate('services')}
                className="cw-pill-cta-dark"
              >
                <span>View All 8 Disciplines</span>
                <i className="bi bi-arrow-right ms-1"></i>
              </button>
            </div>
          </div>

          <div className="row g-4">
            {services.map((service) => (
              <div key={service.id} className="col-md-6 col-lg-3">
                <ServiceCard
                  service={service}
                  onExplore={() => onNavigate('services')}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ALL-INCLUSIVE LUXURY INTERIORS (45-DAY TURNKEY DELIVERY - CRAFTWEL SIGNATURE)
          ===================================================================== */}
      <section className="py-5" style={{ backgroundColor: 'var(--cw-brand-teal)', color: '#FFFFFF' }} id="offersSection">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 rounded-pill" style={{ background: 'rgba(249, 173, 102, 0.15)', border: '1px solid rgba(249, 173, 102, 0.3)' }}>
                <span className="pulse-dot" style={{ backgroundColor: 'var(--cw-brand-amber)' }}></span>
                <span className="small text-uppercase fw-semibold" style={{ fontSize: '0.72rem', color: 'var(--cw-brand-amber)', letterSpacing: '0.12em' }}>
                  ALL-INCLUSIVE LUXURY &bull; 45 DAYS DELIVERY
                </span>
              </div>
              <h2 className="cw-section-title text-white mb-3">
                Transform Your Home Into a Masterpiece
              </h2>
              <p className="fs-5 fw-light mb-4" style={{ color: 'rgba(255, 255, 255, 0.85)', lineHeight: '1.8' }}>
                From ceilings to curtains, we craft every detail with perfection — ensuring stunning turnkey interiors delivered within 45 days across Kochi and Kerala.
              </p>

              {/* 5 Core Inclusions (Circular feature tiles from craftwel.in) */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {[
                  { name: 'False Ceiling', icon: 'bi-grid-1x2' },
                  { name: 'Premium Painting', icon: 'bi-brush' },
                  { name: 'Wallpapers', icon: 'bi-palette' },
                  { name: 'Stylish Curtains', icon: 'bi-aspect-ratio' },
                  { name: 'Electrical Works', icon: 'bi-lightning-charge' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.18)' }}
                  >
                    <i className={`bi ${item.icon}`} style={{ color: 'var(--cw-brand-amber)' }}></i>
                    <span className="small text-white fw-medium">{item.name}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('consultation')}
                className="cw-pill-cta-btn px-4 py-3"
              >
                <span>Get Free 45-Day Estimate</span>
                <i className="bi bi-arrow-up-right ms-1"></i>
              </button>
            </div>

            {/* Special Packages Cards */}
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="p-4 rounded-4 h-100" style={{ background: '#0D2E37', border: '1px solid rgba(249, 173, 102, 0.35)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}>
                    <span className="badge rounded-pill mb-2 px-3 py-1" style={{ background: 'var(--cw-brand-amber)', color: '#10434F', fontWeight: 600, fontSize: '0.72rem' }}>
                      2 BHK ALL-INCLUSIVE
                    </span>
                    <h3 className="font-serif text-white fs-3 mb-1">₹6.5L – ₹6.9L</h3>
                    <p className="small mb-3" style={{ color: 'rgba(255,255,255,0.7)' }}>Complete turnkey interior for modern Kochi apartments.</p>
                    <ul className="list-unstyled small mb-4" style={{ color: 'rgba(255,255,255,0.85)' }}>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>Full False Ceiling & LED</li>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>Modular Kitchen & Storage</li>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>Premium Curtains & Paint</li>
                      <li><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>45-Day Handover Guarantee</li>
                    </ul>
                    <button
                      onClick={() => onNavigate('consultation')}
                      className="btn btn-outline-light rounded-pill w-100 btn-sm py-2"
                    >
                      Enquire for 2BHK ↗
                    </button>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="p-4 rounded-4 h-100 position-relative overflow-hidden" style={{ background: '#0A252D', border: '2px solid var(--cw-brand-amber)', boxShadow: '0 25px 50px rgba(0,0,0,0.35)' }}>
                    <span className="badge rounded-pill mb-2 px-3 py-1" style={{ background: 'var(--cw-brand-amber)', color: '#10434F', fontWeight: 600, fontSize: '0.72rem' }}>
                      3 BHK PREMIUM
                    </span>
                    <h3 className="font-serif text-white fs-3 mb-1">₹8.5L – ₹8.9L</h3>
                    <p className="small mb-3" style={{ color: 'rgba(255,255,255,0.7)' }}>End-to-end luxury execution for spacious flats & villas.</p>
                    <ul className="list-unstyled small mb-4" style={{ color: 'rgba(255,255,255,0.85)' }}>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>Complete False Ceilings</li>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>Grand Living & Modular Kitchen</li>
                      <li className="mb-2"><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>3 Bedrooms Wardrobes & Decor</li>
                      <li><i className="bi bi-check-circle-fill me-2" style={{ color: 'var(--cw-brand-amber)' }}></i>45-Day Handover Guarantee</li>
                    </ul>
                    <button
                      onClick={() => onNavigate('consultation')}
                      className="cw-pill-cta-btn w-100 py-2 justify-content-center btn-sm"
                    >
                      Enquire for 3BHK ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED PROJECTS (Portfolio Gallery with Category Filtering)
          ===================================================================== */}
      <section className="py-5 my-5" id="projectsSection">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 700 }}>
            <span className="cw-section-subtitle justify-content-center">Portfolio</span>
            <h2 className="cw-section-title">Featured Projects</h2>
            <p className="cw-lead">
              A curated exhibition of private residences, visionary penthouses, and bespoke culinary spaces delivered across the country.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="d-flex justify-content-center mb-5">
            <div className="cw-filter-pill-bar">
              {[
                { id: 'all', label: 'All Works' },
                { id: 'luxury-villas', label: 'Luxury Villas' },
                { id: 'modern-apartments', label: 'Modern Apartments' },
                { id: 'modular-kitchens', label: 'Modular Kitchens' },
                { id: 'living-spaces', label: 'Living Spaces' },
                { id: 'bedroom-interiors', label: 'Bedroom Interiors' },
                { id: 'commercial-spaces', label: 'Commercial Spaces' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`cw-filter-pill-btn ${activeFilter === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-md-6 col-lg-4">
                <ProjectCard
                  project={project}
                  onSelect={onSelectProject}
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button
              onClick={() => onNavigate('projects')}
              className="cw-pill-cta-btn px-4 py-3"
            >
              <span>Explore Entire Portfolio (All Categories)</span>
              <i className="bi bi-grid-3x3-gap ms-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DESIGN PHILOSOPHY (Full-Width Cinematic Parallax Section)
          ===================================================================== */}
      <section
        className="py-5 text-white text-center position-relative overflow-hidden"
        style={{
          padding: '10rem 0',
          background: "radial-gradient(circle at center, rgba(29, 29, 27, 0.78) 0%, rgba(29, 29, 27, 0.94) 100%), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85') center/cover no-repeat"
        }}
      >
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: 820 }}>
            <span className="cw-section-subtitle text-white justify-content-center">Our Manifesto</span>
            <h2 className="font-serif fw-light fst-italic mb-4" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', lineHeight: 1.2 }}>
              "Where Design Meets Emotion."
            </h2>
            <p className="fs-5 text-light-50 fw-light mb-4" style={{ color: 'var(--cw-accent-beige)', lineHeight: '1.8' }}>
              Every detail matters. Every corner has a purpose. Every space deserves a thoughtful design.
            </p>
            <button
              onClick={() => onNavigate('about')}
              className="cw-pill-cta-dark px-4 py-3"
            >
              <span>Discover Our Architectural Atelier</span>
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          OUR PROCESS (Interactive Horizontal Timeline 01 -> 06)
          ===================================================================== */}
      <section className="py-5 border-top border-bottom" style={{ backgroundColor: 'var(--cw-bg-ivory-light)' }} id="processSection">
        <div className="container py-lg-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
            <span className="cw-section-subtitle justify-content-center">Methodology</span>
            <h2 className="cw-section-title">Our 6-Step Journey</h2>
            <p className="cw-lead">
              A disciplined, transparent design-to-delivery lifecycle ensuring absolute precision, budget adherence, and serene client experience.
            </p>
          </div>

          <div className="position-relative mt-5">
            <div className="cw-timeline-line d-none d-lg-block">
              <div className="cw-timeline-progress"></div>
            </div>

            <div className="row g-4 text-center">
              {processSteps.map((step) => (
                <div key={step.step} className="col-6 col-lg-2 position-relative" style={{ zIndex: 2 }}>
                  <div className="cw-step-badge mx-auto">{step.step}</div>
                  <h3 className="font-serif fs-5 text-dark mb-1">{step.title}</h3>
                  <p className="small text-muted mb-0" style={{ lineHeight: '1.6' }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-5">
            <button
              onClick={() => onNavigate('process')}
              className="cw-link-arrow bg-transparent border-0"
            >
              <span>Read Comprehensive Process & Deliverables Guide</span>
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          WHY CHOOSE CRAFTWELL? (6 Rounded Pillars)
          ===================================================================== */}
      <section className="py-5 my-5" id="whySection">
        <div className="container py-lg-4">
          <div className="row justify-content-between align-items-end mb-5">
            <div className="col-lg-7">
              <span className="cw-section-subtitle">The Craftwel Advantage</span>
              <h2 className="cw-section-title">Why Choose Craftwel?</h2>
              <p className="cw-lead">
                Our refusal to compromise on materials, structural integrity, and aesthetic finesse sets us apart in high-end architectural interiors.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <div className="p-4 p-lg-5 bg-white border h-100 position-relative shadow-sm" style={{ borderRadius: 24 }}>
                  <i className={`bi ${pillar.icon} fs-2 text-warning mb-3 d-inline-block`}></i>
                  <h3 className="font-serif fs-4 text-dark mb-2">{pillar.title}</h3>
                  <p className="small text-muted mb-0" style={{ lineHeight: '1.7' }}>{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          TESTIMONIALS (Carousel Section)
          ===================================================================== */}
      <section className="py-5 dark-theme" style={{ backgroundColor: 'var(--cw-bg-charcoal)', color: 'var(--cw-text-light)' }} id="testimonialsSection">
        <div className="container py-lg-4">
          <div className="row justify-content-between align-items-end mb-5">
            <div className="col-lg-7">
              <span className="cw-section-subtitle">Client Perspectives</span>
              <h2 className="cw-section-title light">Words of Appreciation</h2>
              <p className="cw-lead">
                Read what esteemed homeowners, entrepreneurs, and real estate developers say about partnering with Craftwel.
                <span className="badge bg-secondary-subtle text-light ms-2 font-sans" style={{ fontSize: '0.65rem' }}>Client Reviews</span>
              </p>
            </div>
            <div className="col-lg-3 text-lg-end">
              <div className="d-flex gap-2 justify-content-lg-end">
                <button
                  onClick={() => setActiveTestimonialIdx((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))}
                  className="btn btn-outline-light rounded-circle p-0 d-flex align-items-center justify-content-center"
                  style={{ width: 44, height: 44 }}
                  aria-label="Previous review"
                >
                  <i className="bi bi-arrow-left"></i>
                </button>
                <button
                  onClick={() => setActiveTestimonialIdx((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0))}
                  className="btn btn-outline-light rounded-circle p-0 d-flex align-items-center justify-content-center"
                  style={{ width: 44, height: 44 }}
                  aria-label="Next review"
                >
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="p-5 border border-secondary" style={{ backgroundColor: '#242422', borderRadius: 28 }}>
                <div className="text-warning mb-3">
                  {[...Array(testimonials[activeTestimonialIdx].rating)].map((_, i) => (
                    <i key={i} className="bi bi-star-fill me-1"></i>
                  ))}
                </div>
                <p className="font-serif fs-3 fst-italic text-white mb-4" style={{ lineHeight: '1.6' }}>
                  "{testimonials[activeTestimonialIdx].review}"
                </p>
                <div className="d-flex align-items-center gap-3 border-top border-secondary pt-4">
                  <img
                    src={testimonials[activeTestimonialIdx].avatar}
                    alt={testimonials[activeTestimonialIdx].name}
                    className="rounded-circle object-fit-cover border border-warning"
                    style={{ width: 56, height: 56 }}
                  />
                  <div>
                    <h4 className="font-serif fs-5 text-white mb-0">{testimonials[activeTestimonialIdx].name}</h4>
                    <span className="small text-secondary">{testimonials[activeTestimonialIdx].projectType} &bull; {testimonials[activeTestimonialIdx].location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CALL TO ACTION (Dark Luxury Section)
          ===================================================================== */}
      <section className="py-5 dark-theme" style={{ backgroundColor: '#141412', color: 'var(--cw-white)', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }} id="ctaSection">
        <div className="container py-lg-4 text-center text-lg-start">
          <div className="row align-items-center justify-content-between g-4">
            <div className="col-lg-8">
              <span className="cw-section-subtitle">Initiate Your Journey</span>
              <h2 className="font-serif fw-normal display-4 text-white mb-3">Let's Create a Space You'll Love.</h2>
              <p className="fs-5 text-light-50 fw-light mb-0" style={{ color: 'var(--cw-accent-beige)' }}>
                Have a vision for your dream home? Let's bring it to life. Schedule an exclusive one-on-one session with our Principal Design Architects.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-lg-end">
                <button
                  onClick={() => onNavigate('consultation')}
                  className="cw-pill-cta-btn px-4 py-3"
                >
                  <span>Book a Consultation</span>
                  <i className="bi bi-calendar-check ms-1"></i>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="cw-pill-cta-dark px-4 py-3"
                >
                  <span>Contact Our Team</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
