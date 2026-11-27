import React, { useState, useEffect } from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      {/* Floating Pill Nav Wrapper */}
      <header className="cw-floating-nav-wrapper">
        <nav className={`cw-floating-pill-nav ${scrolled ? 'scrolled' : ''}`}>
          {/* Brand Logo with CW Monogram Badge */}
          <button
            onClick={() => onNavigate('home')}
            className="cw-pill-brand"
            aria-label="Craftwel Interiors Home"
          >
            <div
              className="cw-brand-symbol fw-bold"
              style={{
                backgroundColor: 'var(--cw-brand-amber)',
                color: 'var(--cw-brand-teal-dark)',
                fontSize: '0.82rem',
                letterSpacing: '-0.02em'
              }}
            >
              CW
            </div>
            <div className="d-flex flex-column text-start ps-1">
              <span className="cw-brand-text" style={{ fontSize: '1.15rem', letterSpacing: '0.08em', lineHeight: '1.1' }}>CRAFTWEL</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.24em', color: 'var(--cw-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>INTERIORS</span>
            </div>
          </button>

          {/* Desktop Links (Pill Buttons) */}
          <div className="d-none d-lg-flex align-items-center">
            <ul className="cw-pill-nav-links">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`cw-pill-nav-btn ${currentPage === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTA Button */}
          <div className="d-flex align-items-center gap-2">
            <button
              onClick={() => onNavigate('consultation')}
              className="cw-pill-cta-btn"
            >
              <span>Book Consultation</span>
              <i className="bi bi-arrow-up-right"></i>
            </button>

            {/* Mobile Menu Toggler */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="d-lg-none btn btn-sm rounded-circle p-2 ms-1 border-0 d-flex align-items-center justify-content-center"
              style={{ width: 38, height: 38, backgroundColor: 'rgba(37, 35, 33, 0.08)' }}
              aria-label="Open navigation menu"
            >
              <i className="bi bi-list fs-5 text-dark"></i>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="cw-drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Offcanvas Drawer */}
      <div className={`cw-offcanvas-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-secondary">
          <div className="d-flex align-items-center gap-2">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 28,
                height: 28,
                borderRadius: '8px',
                background: '#F9AD66',
                color: '#10434F',
                fontWeight: 800,
                fontSize: '0.78rem',
                letterSpacing: '0.04em'
              }}
            >
              CW
            </span>
            <span className="cw-brand-text text-white" style={{ fontSize: '1.05rem', letterSpacing: '0.14em' }}>CRAFTWEL</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="btn-close btn-close-white"
            aria-label="Close"
          ></button>
        </div>

        <ul className="list-unstyled mb-4">
          {navLinks.map((item) => (
            <li key={item.id} className="mb-2">
              <button
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-100 text-start bg-transparent border-0 text-white py-2 d-flex justify-content-between align-items-center ${
                  currentPage === item.id ? 'fw-bold text-warning' : ''
                }`}
                style={{ fontSize: '1.1rem', letterSpacing: '0.04em' }}
              >
                <span>{item.label}</span>
                {currentPage === item.id && <i className="bi bi-arrow-right text-warning"></i>}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => {
            onNavigate('consultation');
            setMobileMenuOpen(false);
          }}
          className="cw-pill-cta-btn w-100 justify-content-center py-3 mb-4"
        >
          <span>Book Consultation</span>
          <i className="bi bi-arrow-up-right ms-1"></i>
        </button>

        <div className="border-top border-secondary pt-3 mt-4 small text-secondary">
          <div className="text-uppercase text-muted mb-1" style={{ fontSize: '0.7rem' }}>Direct Line</div>
          <a href={`tel:${CRAFTWELL_DATA.company.phone.replace(/[^0-9+]/g, '')}`} className="text-white d-block mb-1">
            {CRAFTWELL_DATA.company.displayPhone}
          </a>
          <a href={`mailto:${CRAFTWELL_DATA.company.email}`} className="text-secondary d-block">
            {CRAFTWELL_DATA.company.email}
          </a>
        </div>
      </div>
    </>
  );
}
