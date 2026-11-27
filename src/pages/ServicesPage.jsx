import React from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ServicesPage({ onNavigate }) {
  const { services } = CRAFTWELL_DATA;

  return (
    <div className="cw-services-page">
      {/* Modern Banner with Clear Floating Nav Space */}
      <header
        className="cw-inner-page-banner"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80')"
        }}
      >
        <div className="cw-inner-banner-overlay"></div>
        <div className="container cw-inner-banner-content">
          <div className="cw-header-pill-badge">
            <span className="pulse-dot"></span>
            <span>8 SPECIALIZED DISCIPLINES &bull; CRAFTWEL INTERIORS</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">Our Design Services</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            From modular kitchens and cozy living spaces to all-inclusive 45-day turnkey home solutions across Kerala, discover how we craft spaces that define your lifestyle.
          </p>
        </div>
      </header>

      {/* Detailed Services Listing (8 Disciplines in Modern Rounded Cards) */}
      <div className="container py-5 my-4">
        {services.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.id}
              className="py-5"
              id={service.id}
            >
              <div className="p-4 p-lg-5 bg-white rounded-4 border shadow-sm">
                <div className="row align-items-center g-5">
                  <div className={`col-lg-6 ${isEven ? 'order-lg-2' : ''}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-100 shadow-md object-fit-cover"
                      style={{ height: '420px', borderRadius: 24 }}
                      loading="lazy"
                    />
                  </div>
                  <div className={`col-lg-6 ${isEven ? 'order-lg-1' : ''}`}>
                    <span className="cw-section-subtitle">Discipline {service.number}</span>
                    <h2 className="cw-section-title">{service.title}</h2>
                    <p className="cw-lead">{service.shortDescription}</p>
                    <p className="text-muted" style={{ lineHeight: '1.7' }}>
                      {service.fullDescription}
                    </p>

                    <div className="mb-4">
                      <h5 className="font-serif fs-5 text-dark mb-2">Design Highlights & Deliverables:</h5>
                      <ul className="list-unstyled text-muted small">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="mb-2 d-flex align-items-start">
                            <i className="bi bi-check2-circle text-warning me-2 fs-6"></i>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-flex flex-wrap gap-3">
                      <button
                        onClick={() => onNavigate('consultation')}
                        className="cw-pill-cta-btn"
                      >
                        <span>Enquire for {service.title}</span>
                        <i className="bi bi-arrow-up-right ms-1"></i>
                      </button>
                      <button
                        onClick={() => onNavigate('projects')}
                        className="cw-pill-cta-dark"
                      >
                        <span>View Related Works</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: '#141412' }}>
        <div className="container py-4">
          <h2 className="font-serif display-5 mb-3">Ready to Transform Your Space with Craftwel?</h2>
          <p className="text-secondary fs-5 mb-4">Book a complimentary 45-minute spatial consultation with our interior designers at our Kochi design studio or via 3D virtual walkthrough.</p>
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
