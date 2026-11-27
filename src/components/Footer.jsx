import React from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function Footer({ onNavigate }) {
  const { company } = CRAFTWELL_DATA;

  return (
    <footer className="cw-footer" style={{ backgroundColor: '#0D141C', color: 'var(--cw-text-light-muted)', padding: '6rem 0 2rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <div className="container">
        <div className="row g-5">
          {/* Brand Info */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle fw-bold"
                style={{
                  width: 36,
                  height: 36,
                  backgroundColor: 'var(--cw-brand-amber)',
                  color: 'var(--cw-brand-teal-dark)',
                  fontSize: '0.85rem'
                }}
              >
                CW
              </div>
              <div className="d-flex flex-column text-start">
                <span className="text-white fw-bold" style={{ fontSize: '1.2rem', letterSpacing: '0.08em', lineHeight: '1.1' }}>CRAFTWEL</span>
                <span style={{ fontSize: '0.55rem', letterSpacing: '0.24em', color: 'var(--cw-brand-amber)', textTransform: 'uppercase', fontWeight: 600 }}>INTERIORS</span>
              </div>
            </div>
            <p className="text-secondary small mb-4" style={{ lineHeight: '1.8' }}>
              Craftwel Interiors is a premier luxury interior design firm based in Kochi, Kerala. From ceilings to curtains, we craft every detail with perfection — ensuring stunning interiors delivered within 45 days.
            </p>
            <div className="d-flex gap-2 mt-3">
              <a href={company.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary" style={{ width: 40, height: 40 }}>
                <i className="bi bi-instagram"></i>
              </a>
              <a href={company.socials.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary" style={{ width: 40, height: 40 }}>
                <i className="bi bi-facebook"></i>
              </a>
              <a href={company.socials.twitter} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary" style={{ width: 40, height: 40 }}>
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary" style={{ width: 40, height: 40 }}>
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <h4 className="font-serif fs-5 text-white mb-3">Explore</h4>
            <ul className="list-unstyled text-secondary small">
              <li className="mb-2"><button onClick={() => onNavigate('home')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">Home</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('about')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">About Us</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">Our Services</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('projects')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">Portfolio</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('process')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">45-Day Process</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('consultation')} className="bg-transparent border-0 p-0 text-secondary text-start hover-warning">Consultation</button></li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="col-6 col-lg-3">
            <h4 className="font-serif fs-5 text-white mb-3">Our Services</h4>
            <ul className="list-unstyled text-secondary small">
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">Living Space</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">Kitchen Space</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">Bed Room</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">Dining Space</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">Kids Space</button></li>
              <li className="mb-2"><button onClick={() => onNavigate('services')} className="bg-transparent border-0 p-0 text-secondary text-start">3D Design Works</button></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="col-lg-3">
            <h4 className="font-serif fs-5 text-white mb-3">Studio & Contact</h4>
            <p className="small text-secondary mb-2">
              <i className="bi bi-geo-alt text-warning me-2"></i>
              <span>{company.fullAddress}</span>
            </p>
            <p className="small text-secondary mb-2">
              <i className="bi bi-telephone text-warning me-2"></i>
              <a href={`tel:${company.phone.replace(/[^0-9+]/g, '')}`} className="text-secondary">{company.displayPhone}</a>
            </p>
            <p className="small text-secondary mb-2">
              <i className="bi bi-envelope text-warning me-2"></i>
              <a href={`mailto:${company.email}`} className="text-secondary">{company.email}</a>
            </p>
            <p className="small text-secondary mb-3">
              <i className="bi bi-clock text-warning me-2"></i>
              <span>{company.workingHours}</span>
            </p>
            <a
              href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-success btn-sm w-100 text-white border-success"
            >
              <i className="bi bi-whatsapp me-2"></i>Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-top border-secondary pt-4 mt-5 d-flex flex-column flex-md-row justify-content-between align-items-center small text-secondary">
          <p className="mb-2 mb-md-0">
            &copy; {new Date().getFullYear()} CRAFTWEL INTERIORS. All Rights Reserved.
          </p>
          <div className="d-flex gap-4">
            <button onClick={() => onNavigate('privacy')} className="bg-transparent border-0 p-0 text-secondary">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="bg-transparent border-0 p-0 text-secondary">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
