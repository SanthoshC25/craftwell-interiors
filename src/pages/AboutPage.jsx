import React from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function AboutPage({ onNavigate }) {
  const team = CRAFTWELL_DATA.team || [];

  return (
    <div className="cw-about-page">
      {/* Modern Banner with Clear Floating Nav Space */}
      <header
        className="cw-inner-page-banner"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')"
        }}
      >
        <div className="cw-inner-banner-overlay"></div>
        <div className="container cw-inner-banner-content">
          <div className="cw-header-pill-badge">
            <span className="pulse-dot"></span>
            <span>OVER 10 YEARS OF CRAFTSMANSHIP &bull; KOCHI, KERALA</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">About Craftwel Interiors</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            Creating inspiring spaces that reflect your vision. We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art.
          </p>
        </div>
      </header>

      {/* Narrative Section */}
      <section className="py-5 my-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="cw-section-subtitle">Who We Are</span>
              <h2 className="cw-section-title">Creating Inspiring Spaces That Reflect Your Vision</h2>
              <p className="cw-lead">
                We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art. Our team of passionate designers and skilled artisans combines creativity, innovation, and functionality to craft interiors that reflect your unique lifestyle and aspirations.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                From elegant residences to sophisticated commercial spaces, we specialize in delivering bespoke, high-quality designs with meticulous attention to detail. Every project is a collaborative journey, where your vision meets our expertise, resulting in spaces that are not only beautiful but also practical and enduring.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                With over 10 years of experience, we have built a strong reputation for excellence, precision, and creativity. Based in Kochi, Kerala, we have successfully completed numerous projects across Kerala, blending local insights with international design trends to create spaces that are modern, luxurious, and timeless.
              </p>
              <div className="d-flex gap-4 mt-4 pt-2">
                <div className="p-3 bg-white rounded-4 border">
                  <h4 className="font-serif fs-2 text-dark mb-0">10<span style={{ color: 'var(--cw-brand-amber)' }}>+</span></h4>
                  <small className="text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.72rem' }}>Years in Kerala</small>
                </div>
                <div className="p-3 bg-white rounded-4 border">
                  <h4 className="font-serif fs-2 text-dark mb-0">45<span style={{ color: 'var(--cw-brand-amber)' }}> Days</span></h4>
                  <small className="text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.72rem' }}>Handover Promise</small>
                </div>
                <div className="p-3 bg-white rounded-4 border">
                  <h4 className="font-serif fs-2 text-dark mb-0">450<span style={{ color: 'var(--cw-brand-amber)' }}>+</span></h4>
                  <small className="text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.72rem' }}>Completed Spaces</small>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                  alt="Craftwel Design Studio Kochi"
                  className="w-100 shadow-lg object-fit-cover"
                  style={{ height: '520px', borderRadius: 28 }}
                />
                <div
                  className="p-4 bg-white border position-absolute bottom-0 start-0 m-4 d-none d-md-block shadow-sm"
                  style={{ maxWidth: 320, borderRadius: 20 }}
                >
                  <small className="text-uppercase fw-bold d-block mb-1" style={{ color: 'var(--cw-brand-amber)' }}>Our Credo</small>
                  <p className="mb-0 small text-dark fst-italic">"Luxury is not just about aesthetics; it is about crafting meaningful, enduring spaces that leave a lasting impression."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-5 dark-theme" style={{ backgroundColor: 'var(--cw-brand-teal)', color: 'var(--cw-white)' }}>
        <div className="container py-4">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-5 border border-secondary h-100" style={{ backgroundColor: '#0A2E37', borderRadius: 28 }}>
                <i className="bi bi-eye fs-1 mb-4 d-inline-block" style={{ color: 'var(--cw-brand-amber)' }}></i>
                <span className="cw-section-subtitle text-white">Our Vision</span>
                <h3 className="font-serif fs-2 mb-3">Redefining Style & Refinement</h3>
                <p className="text-light-50" style={{ lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
                  To be the leading luxury interior design brand, recognized for creating iconic, sophisticated, and personalized spaces that redefine the standards of style and refinement globally.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-5 border border-secondary h-100" style={{ backgroundColor: '#0A2E37', borderRadius: 28 }}>
                <i className="bi bi-compass fs-1 mb-4 d-inline-block" style={{ color: 'var(--cw-brand-amber)' }}></i>
                <span className="cw-section-subtitle text-white">Our Mission</span>
                <h3 className="font-serif fs-2 mb-3">Timeless Expressions of Elegance</h3>
                <p className="text-light-50" style={{ lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
                  To transform spaces into timeless expressions of elegance and comfort, blending artistry, functionality, and innovation to create interiors that reflect our clients’ unique lifestyles and aspirations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container py-4">
          <div className="row justify-content-between align-items-end mb-5">
            <div className="col-lg-7">
              <span className="cw-section-subtitle">Leadership</span>
              <h2 className="cw-section-title">The Minds Behind Craftwel</h2>
              <p className="cw-lead">
                Our multi-disciplinary team brings together decades of architectural heritage, computational 3D mastery, and on-site engineering precision.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {(team || []).map((member, idx) => (
              <div key={idx} className="col-md-6 col-lg-3">
                <div className="card border-0 bg-transparent h-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="card-img-top object-fit-cover mb-3 shadow-sm"
                    style={{ height: '340px', borderRadius: 22 }}
                    loading="lazy"
                  />
                  <div className="card-body p-0">
                    <h4 className="font-serif fs-5 mb-1">{member.name}</h4>
                    <span className="text-warning small text-uppercase fw-semibold d-block mb-2" style={{ fontSize: '0.72rem' }}>{member.role}</span>
                    <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment to Quality */}
      <section className="py-5 my-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <span className="cw-section-subtitle">Standards & Craft</span>
              <h2 className="cw-section-title">An Unwavering Commitment to Quality</h2>
              <p className="cw-lead">
                We operate with zero tolerance for shortcuts. Every material, joint, screw, and finish that enters your residence is backed by our strict warranties.
              </p>
              <ul className="list-unstyled mt-4">
                <li className="d-flex align-items-start mb-3 p-3 bg-white rounded-4 border">
                  <i className="bi bi-shield-check text-warning fs-3 me-3"></i>
                  <div>
                    <strong>10-Year Comprehensive Woodwork Warranty</strong>
                    <p className="text-muted small mb-0">Full structural warranty covering all bespoke cabinetry, wardrobes, and modular carcass units.</p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-3 p-3 bg-white rounded-4 border">
                  <i className="bi bi-gear-wide text-warning fs-3 me-3"></i>
                  <div>
                    <strong>Certified European Hardware</strong>
                    <p className="text-muted small mb-0">We use only Blum, Hafele, and Hettich mechanisms tested for 200,000+ open-close cycles.</p>
                  </div>
                </li>
                <li className="d-flex align-items-start p-3 bg-white rounded-4 border">
                  <i className="bi bi-clock-history text-warning fs-3 me-3"></i>
                  <div>
                    <strong>On-Time Handover Guarantee</strong>
                    <p className="text-muted small mb-0">Strict gantt project management with contractual delivery milestones and zero budget inflation.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <img
                src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=85"
                alt="Woodworking and Craftsmanship"
                className="w-100 shadow-md"
                style={{ borderRadius: 28 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: '#141412' }}>
        <div className="container py-4">
          <h2 className="font-serif display-5 mb-3">Experience the Craftwel Difference.</h2>
          <p className="text-secondary fs-5 mb-4">Visit our Kochi design studio or schedule an in-depth consultation with our Principal Designers today.</p>
          <button
            onClick={() => onNavigate('consultation')}
            className="cw-pill-cta-btn px-4 py-3"
          >
            <span>Book a Consultation</span>
            <i className="bi bi-arrow-up-right ms-1"></i>
          </button>
        </div>
      </section>
    </div>
  );
}
