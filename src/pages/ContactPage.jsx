import React, { useState } from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ContactPage({ onFormSubmitSuccess }) {
  const { company } = CRAFTWELL_DATA;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: 'Residential Interior Design',
    propertyType: 'Independent Luxury Villa',
    location: '',
    budget: '₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)',
    message: ''
  });

  const [validated, setValidated] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.location || !formData.message) {
      setValidated(true);
      return;
    }

    setSubmitting(true);

    const lead = {
      ...formData,
      id: 'CW-' + Date.now(),
      submittedAt: new Date().toISOString(),
      formType: 'Contact Page Enquiry'
    };

    try {
      const existing = JSON.parse(localStorage.getItem('craftwell_leads') || '[]');
      existing.unshift(lead);
      localStorage.setItem('craftwell_leads', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage unavailable', err);
    }

    setTimeout(() => {
      setSubmitting(false);
      setValidated(false);

      const waMessage = encodeURIComponent(
        `*New Interior Design Enquiry - Craftwel Interiors*\n\n` +
        `*Name:* ${formData.fullName}\n` +
        `*Phone:* ${formData.phone}\n` +
        `*Email:* ${formData.email}\n` +
        `*Project:* ${formData.projectType}\n` +
        `*Property:* ${formData.propertyType}\n` +
        `*Location:* ${formData.location}\n` +
        `*Budget:* ${formData.budget}\n` +
        `*Brief:* ${formData.message}`
      );
      const waUrl = `https://wa.me/${company.whatsappNumber}?text=${waMessage}`;

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        projectType: 'Residential Interior Design',
        propertyType: 'Independent Luxury Villa',
        location: '',
        budget: '₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)',
        message: ''
      });

      onFormSubmitSuccess({
        title: 'Enquiry Received Successfully',
        message: `Thank you, ${lead.fullName}! Our Principal Architect will review your ${lead.projectType} brief within 24 hours.`,
        waUrl
      });
    }, 800);
  };

  return (
    <div className="cw-contact-page">
      {/* Modern Banner with Clear Floating Nav Space */}
      <header
        className="cw-inner-page-banner"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80')"
        }}
      >
        <div className="cw-inner-banner-overlay"></div>
        <div className="container cw-inner-banner-content">
          <div className="cw-header-pill-badge">
            <span className="pulse-dot"></span>
            <span>DIRECT CONNECT & STUDIO ENQUIRIES</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">Contact Our Studio</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            Have a project in mind or wish to tour our materials library? Reach out directly to our design advisory council.
          </p>
        </div>
      </header>

      {/* Main Content: Modern Info Cards & Pill Form */}
      <section className="py-5 my-5">
        <div className="container">
          <div className="row g-5">
            {/* Studio Info Card */}
            <div className="col-lg-5">
              <div className="cw-modern-info-card">
                <span className="cw-section-subtitle mb-2">Get In Touch</span>
                <h2 className="font-serif fs-2 text-dark mb-3">Let's Discuss Your Space</h2>
                <p className="text-muted small mb-4" style={{ lineHeight: '1.8' }}>
                  Whether you are planning a new luxury villa, remodeling an apartment penthouse, or creating high-impact commercial headquarters, our architects are ready to guide you.
                </p>

                <div className="cw-info-row">
                  <div className="cw-info-icon-pill">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div>
                    <strong className="d-block text-dark small text-uppercase" style={{ letterSpacing: '0.05em' }}>Studio Address</strong>
                    <span className="text-muted small">{company.fullAddress}</span>
                  </div>
                </div>

                <div className="cw-info-row">
                  <div className="cw-info-icon-pill">
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div>
                    <strong className="d-block text-dark small text-uppercase" style={{ letterSpacing: '0.05em' }}>Direct Telephone</strong>
                    <a href={`tel:${company.phone.replace(/[^0-9+]/g, '')}`} className="text-muted small text-decoration-none">
                      {company.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="cw-info-row">
                  <div className="cw-info-icon-pill">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div>
                    <strong className="d-block text-dark small text-uppercase" style={{ letterSpacing: '0.05em' }}>Email Enquiries</strong>
                    <a href={`mailto:${company.email}`} className="text-muted small text-decoration-none">
                      {company.email}
                    </a>
                  </div>
                </div>

                <div className="cw-info-row mb-4">
                  <div className="cw-info-icon-pill">
                    <i className="bi bi-clock"></i>
                  </div>
                  <div>
                    <strong className="d-block text-dark small text-uppercase" style={{ letterSpacing: '0.05em' }}>Working Hours</strong>
                    <span className="text-muted small">{company.workingHours}</span>
                  </div>
                </div>

                {/* Instant WhatsApp Pill Card */}
                <div className="p-4 rounded-4 text-white text-center" style={{ backgroundColor: '#1A1A18' }}>
                  <i className="bi bi-whatsapp fs-2 text-success mb-2 d-inline-block"></i>
                  <h5 className="font-serif fs-5 mb-1 text-white">Instant WhatsApp Connect</h5>
                  <p className="small text-secondary mb-3">Send your floor plan or query directly to our on-call design lead.</p>
                  <a
                    href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success rounded-pill w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold"
                  >
                    <i className="bi bi-whatsapp"></i>
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Modern Enquiry Form Card */}
            <div className="col-lg-7">
              <div className="cw-modern-form-card">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="cw-brand-symbol" style={{ width: 28, height: 28, fontSize: '0.75rem' }}>
                    <i className="bi bi-pencil-square"></i>
                  </span>
                  <h3 className="font-serif fs-3 mb-0 text-dark">Send Project Enquiry</h3>
                </div>
                <p className="text-muted small mb-4">Please fill in your details below. Our Principal Architects review briefs within 24 hours.</p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    {/* 1. Full Name */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Full Name <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className="cw-modern-input"
                          placeholder="e.g. Vikram Malhotra"
                          required
                        />
                        {validated && !formData.fullName && (
                          <div className="text-danger small mt-1 ms-2">Please enter your full name.</div>
                        )}
                      </div>
                    </div>

                    {/* 2. Email Address */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Email Address <span className="text-danger">*</span></label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="cw-modern-input"
                          placeholder="name@domain.com"
                          required
                        />
                        {validated && !formData.email && (
                          <div className="text-danger small mt-1 ms-2">Valid email is required.</div>
                        )}
                      </div>
                    </div>

                    {/* 3. Phone Number */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Phone Number <span className="text-danger">*</span></label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="cw-modern-input"
                          placeholder="+91 98765 43210"
                          required
                        />
                        {validated && !formData.phone && (
                          <div className="text-danger small mt-1 ms-2">Contact phone is required.</div>
                        )}
                      </div>
                    </div>

                    {/* 4. Project Type */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Service Required <span className="text-danger">*</span></label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="cw-modern-select"
                          required
                        >
                          <option value="All-Inclusive Luxury Turnkey (45 Days)">All-Inclusive Luxury Turnkey (45 Days)</option>
                          <option value="2BHK Package (₹6.5L – ₹6.9L)">2BHK Package (₹6.5L – ₹6.9L)</option>
                          <option value="3BHK Package (₹8.5L – ₹8.9L)">3BHK Package (₹8.5L – ₹8.9L)</option>
                          <option value="Living Space Design">Living Space Design</option>
                          <option value="Modular Kitchen Space">Modular Kitchen Space</option>
                          <option value="Bed Room Design">Bed Room Design</option>
                          <option value="Dining Space Design">Dining Space Design</option>
                          <option value="Kids Space Design">Kids Space Design</option>
                          <option value="3D Works & Visualization">3D Works & Visualization</option>
                          <option value="Commercial & Office Interiors">Commercial & Office Interiors</option>
                        </select>
                      </div>
                    </div>

                    {/* 5. Property Type */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Property Type <span className="text-danger">*</span></label>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleChange}
                          className="cw-modern-select"
                          required
                        >
                          <option value="2 BHK / 3 BHK Apartment">2 BHK / 3 BHK Apartment</option>
                          <option value="Independent Luxury Villa">Independent Luxury Villa</option>
                          <option value="Waterfront / Penthouse">Waterfront / Penthouse</option>
                          <option value="Commercial Office Space">Commercial Office Space</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    {/* 6. Location */}
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Location / City <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          className="cw-modern-input"
                          placeholder="e.g. Kakkanad, Kochi"
                          required
                        />
                        {validated && !formData.location && (
                          <div className="text-danger small mt-1 ms-2">Please enter property location.</div>
                        )}
                      </div>
                    </div>

                    {/* 7. Estimated Budget */}
                    <div className="col-12">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Estimated Investment Budget <span className="text-danger">*</span></label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="cw-modern-select"
                          required
                        >
                          <option value="₹15 Lakhs – ₹30 Lakhs (Single Space / Kitchen)">₹15 Lakhs – ₹30 Lakhs (Single Space / Kitchen)</option>
                          <option value="₹30 Lakhs – ₹60 Lakhs (Premium Apartment)">₹30 Lakhs – ₹60 Lakhs (Premium Apartment)</option>
                          <option value="₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)">₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)</option>
                          <option value="₹1.2 Crore+ (Ultra-Luxury Estate / Commercial)">₹1.2 Crore+ (Ultra-Luxury Estate / Commercial)</option>
                          <option value="Undetermined / Design Consultation First">Undetermined / Design Consultation First</option>
                        </select>
                      </div>
                    </div>

                    {/* 8. Message */}
                    <div className="col-12">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Project Vision / Details <span className="text-danger">*</span></label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          className="cw-modern-textarea"
                          rows="4"
                          placeholder="Tell us about your space, key milestones, preferences, and timeline..."
                          required
                        ></textarea>
                        {validated && !formData.message && (
                          <div className="text-danger small mt-1 ms-2">Please provide project details.</div>
                        )}
                      </div>
                    </div>

                    <div className="col-12 mt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="cw-pill-cta-btn w-100 py-3 justify-content-center"
                        style={{ fontSize: '0.925rem' }}
                      >
                        {submitting ? (
                          <span>Processing Enquiry...</span>
                        ) : (
                          <>
                            <span>Submit Enquiry to Principal Architect</span>
                            <i className="bi bi-arrow-up-right ms-1"></i>
                          </>
                        )}
                      </button>
                      <small className="text-muted d-block text-center mt-2" style={{ fontSize: '0.75rem' }}>
                        <i className="bi bi-lock me-1"></i>Your information is private and strictly kept confidential.
                      </small>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section with Rounded Frame */}
      <section className="py-4 mb-5">
        <div className="container">
          <div
            className="ratio ratio-21x9 shadow-sm"
            style={{ minHeight: '380px', borderRadius: 28, overflow: 'hidden', border: '1px solid rgba(37, 35, 33, 0.08)' }}
          >
            <iframe
              src={company.mapEmbedUrl}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Craftwel Interiors Location Map"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
