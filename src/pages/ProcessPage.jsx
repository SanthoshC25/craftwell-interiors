import React, { useState } from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ProcessPage({ onNavigate }) {
  const { processSteps, faqs } = CRAFTWELL_DATA;
  const [openFaq, setOpenFaq] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
  ];

  return (
    <div className="cw-process-page">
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
            <span>METHODOLOGY & EXECUTION PRECISION</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">Our 6-Step Process</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            From initial conceptual dialogue to photorealistic 3D visualization and white-glove turnkey delivery, explore our disciplined design roadmap.
          </p>
        </div>
      </header>

      {/* Process Steps Deep Dive (01 - 06 in Modern Rounded Cards) */}
      <section className="py-5 my-5">
        <div className="container">
          {processSteps.map((step, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={step.step}
                className="mb-5 p-4 p-lg-5 bg-white rounded-4 border shadow-sm"
              >
                <div className="row align-items-center g-5">
                  <div className={`col-lg-5 ${isEven ? 'order-lg-2' : ''}`}>
                    <div className="d-flex align-items-baseline gap-3 mb-2">
                      <span className="font-serif display-4 text-warning">{step.step}</span>
                      <span className="badge rounded-pill bg-dark text-warning p-2 px-3 text-uppercase" style={{ letterSpacing: '0.08em', fontSize: '0.72rem' }}>
                        {step.duration}
                      </span>
                    </div>
                    <h2 className="cw-section-title fs-2 mb-2">{step.title}</h2>
                    <h5 className="text-muted fw-normal mb-3">{step.subtitle}</h5>
                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                      {step.description}
                    </p>
                    <div className="p-3 bg-light rounded-4 border">
                      <strong className="d-block small text-uppercase text-dark mb-2">Key Deliverables:</strong>
                      <ul className="list-unstyled small text-muted mb-0">
                        {step.deliverables.map((del, dIdx) => (
                          <li key={dIdx} className="mb-1">
                            <i className="bi bi-check2 text-warning me-2"></i>{del}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={`col-lg-7 ${isEven ? 'order-lg-1' : ''}`}>
                    <img
                      src={images[idx]}
                      alt={step.title}
                      className="w-100 shadow-md object-fit-cover"
                      style={{ height: '380px', borderRadius: 24 }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Frequently Asked Questions in Rounded Modern Accordion */}
      <section className="py-5 bg-white border-top">
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
            <span className="cw-section-subtitle justify-content-center">Clarity & Confidence</span>
            <h2 className="cw-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map((faq, fIdx) => (
                <div key={fIdx} className="rounded-4 border mb-3 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                    className="w-100 text-start p-4 bg-transparent border-0 d-flex justify-content-between align-items-center"
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="font-serif fs-5 text-dark fw-normal">{faq.q}</span>
                    <i className={`bi ${openFaq === fIdx ? 'bi-chevron-up' : 'bi-chevron-down'} text-warning fs-5`}></i>
                  </button>
                  {openFaq === fIdx && (
                    <div className="px-4 pb-4 text-muted small" style={{ lineHeight: '1.8' }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: '#141412' }}>
        <div className="container py-4">
          <h2 className="font-serif display-5 mb-3">Ready to Start Step 01 Today?</h2>
          <p className="text-secondary fs-5 mb-4">Book your initial consultation and let our architectural designers guide you through the journey.</p>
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
