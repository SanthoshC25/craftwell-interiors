import React, { useState } from 'react';
import { CRAFTWELL_DATA } from '../data/craftwellData';

export default function ConsultationPage({ onFormSubmitSuccess }) {
  const { company } = CRAFTWELL_DATA;

  // Configurator state
  const [propertyType, setPropertyType] = useState('2BHK / 3BHK Premium Apartment');
  const [selectedSpaces, setSelectedSpaces] = useState(['Living Space', 'Kitchen Space (Modular)']);
  const [aestheticStyle, setAestheticStyle] = useState('Contemporary Luxury');
  const [budgetTier, setBudgetTier] = useState('3BHK Premium Package (₹8.5L – ₹8.9L)');
  const [format, setFormat] = useState('Kochi Design Studio Visit');
  const [preferredDate, setPreferredDate] = useState('');

  // Contact details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const [validated, setValidated] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleSpace = (space) => {
    if (selectedSpaces.includes(space)) {
      if (selectedSpaces.length > 1) {
        setSelectedSpaces(selectedSpaces.filter(s => s !== space));
      }
    } else {
      setSelectedSpaces([...selectedSpaces, space]);
    }
  };

  const propertyOptions = [
    { id: '2BHK / 3BHK Premium Apartment', icon: 'bi-building', label: 'Apartment (2BHK / 3BHK)' },
    { id: 'Independent Luxury Villa', icon: 'bi-house-heart', label: 'Luxury Villa' },
    { id: 'Penthouse / Duplex Suite', icon: 'bi-buildings', label: 'Penthouse / Duplex' },
    { id: 'Traditional Kerala Residence', icon: 'bi-houses', label: 'Kerala Residence' },
    { id: 'Commercial Office / Retail', icon: 'bi-briefcase', label: 'Commercial Space' }
  ];

  const spacesOptions = [
    'Living Space',
    'Kitchen Space (Modular)',
    'Bed Room Sanctuary',
    'Dining Space',
    'Kids Space',
    'All-Inclusive Turnkey (45 Days)'
  ];

  const styleOptions = [
    { id: 'Contemporary Luxury', desc: 'Premium quartz surfaces, sleek cove lighting, champagne accents and clean lines' },
    { id: 'Modern Scandinavian', desc: 'Warm fluted oak, neutral textures, open spatial flow, and functional elegance' },
    { id: 'Warm Kerala Heritage Fusion', desc: 'Teak wood highlights, warm earth tones, tropical breezeways, and refined brass' },
    { id: 'Minimalist Architectural', desc: 'Seamless monolithic finishes, concealed storage, and circadian ambient illumination' }
  ];

  const budgetOptions = [
    '2BHK All-Inclusive (₹6.5L – ₹6.9L)',
    '3BHK Premium Package (₹8.5L – ₹8.9L)',
    'Custom Luxury Villa (₹15L – ₹35L)',
    'Ultra-Luxury / Commercial (₹35L+)'
  ];

  const formatOptions = [
    { id: 'Kochi Design Studio Visit', icon: 'bi-palette', label: 'Design Studio Visit', desc: 'Touch premium finishes & review 3D designs at our Kochi Studio' },
    { id: 'On-Site Walkthrough (Kochi / Kerala)', icon: 'bi-geo-alt', label: 'On-Site Walkthrough', desc: 'Our senior interior designer evaluates your property directly on-ground' },
    { id: 'Virtual 3D Video Call (NRI & Global)', icon: 'bi-camera-video', label: 'Virtual 3D Consultation', desc: 'Interactive HD online design session tailored for NRI & outstation clients' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !location) {
      setValidated(true);
      return;
    }

    setSubmitting(true);

    const lead = {
      id: 'CW-CONF-' + Date.now(),
      submittedAt: new Date().toISOString(),
      formType: 'Interactive Consultation Configurator',
      fullName,
      email,
      phone,
      location,
      propertyType,
      selectedSpaces: selectedSpaces.join(', '),
      aestheticStyle,
      budget: budgetTier,
      format,
      preferredDate: preferredDate || 'Earliest Available',
      message: message || 'Configured via Interactive Studio'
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
        `*New Consultation Booking - Craftwel Interiors*\n\n` +
        `*Name:* ${fullName}\n` +
        `*Phone:* ${phone}\n` +
        `*Email:* ${email}\n` +
        `*Location:* ${location}\n` +
        `*Property:* ${propertyType}\n` +
        `*Spaces:* ${selectedSpaces.join(', ')}\n` +
        `*Style:* ${aestheticStyle}\n` +
        `*Budget:* ${budgetTier}\n` +
        `*Format:* ${format}\n` +
        `*Preferred Date:* ${preferredDate || 'Flexible'}\n` +
        `*Brief:* ${message || 'Ready for consultation'}`
      );
      const waUrl = `https://wa.me/${company.whatsappNumber}?text=${waMessage}`;

      onFormSubmitSuccess({
        title: 'Consultation Configured Successfully',
        message: `Thank you, ${fullName}! Your ${propertyType} consultation session has been logged. Our Senior Architect will reach out to confirm your slot.`,
        waUrl
      });
    }, 800);
  };

  return (
    <div className="cw-consultation-page">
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
            <span>INTERACTIVE DESIGN CONFIGURATOR</span>
          </div>
          <h1 className="cw-display-1 text-white mb-3">Book Your Design Consultation</h1>
          <p className="fs-5 text-light-50 fw-light mx-auto mb-0" style={{ color: 'var(--cw-accent-beige)', maxWidth: 660 }}>
            Customize your property profile, design mood, and meeting preference below. Our Principal Architects will prepare a bespoke spatial preview for your session.
          </p>
        </div>
      </header>

      {/* Main Interactive Configurator */}
      <section className="py-5 my-4">
        <div className="container">
          <div className="row g-5">
            {/* Left Steps Panel */}
            <div className="col-lg-8">
              <form onSubmit={handleSubmit} noValidate>
                {/* Step 1: Property Type */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>1</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Select Your Property Type</h4>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {propertyOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPropertyType(opt.id)}
                        className={`cw-choice-pill ${propertyType === opt.id ? 'active' : ''}`}
                      >
                        <i className={`bi ${opt.icon}`}></i>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Spaces Required */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>2</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Select Spaces to Design</h4>
                  </div>
                  <p className="small text-muted mb-3">Select all spaces that apply to your project:</p>
                  <div className="d-flex flex-wrap gap-2">
                    {spacesOptions.map((sp) => {
                      const isSelected = selectedSpaces.includes(sp);
                      return (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => toggleSpace(sp)}
                          className={`cw-choice-pill ${isSelected ? 'active' : ''}`}
                        >
                          <i className={`bi ${isSelected ? 'bi-check2-circle' : 'bi-plus-circle'}`}></i>
                          <span>{sp}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Aesthetic Mood */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>3</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Choose Design Aesthetic Mood</h4>
                  </div>
                  <div className="row g-3">
                    {styleOptions.map((style) => (
                      <div key={style.id} className="col-md-6">
                        <div
                          onClick={() => setAestheticStyle(style.id)}
                          className={`cw-choice-card-box ${aestheticStyle === style.id ? 'active' : ''}`}
                        >
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <h5 className="font-serif fs-5 mb-0 text-dark">{style.id}</h5>
                            {aestheticStyle === style.id && (
                              <i className="bi bi-check-circle-fill text-warning"></i>
                            )}
                          </div>
                          <small className="text-muted" style={{ lineHeight: '1.5', display: 'block' }}>
                            {style.desc}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 4: Budget Tier */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>4</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Planned Investment Bracket</h4>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {budgetOptions.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudgetTier(b)}
                        className={`cw-choice-pill ${budgetTier === b ? 'active' : ''}`}
                      >
                        <i className="bi bi-cash-stack"></i>
                        <span>{b}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 5: Format & Date */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>5</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Consultation Experience Format</h4>
                  </div>
                  <div className="row g-3 mb-4">
                    {formatOptions.map((fmt) => (
                      <div key={fmt.id} className="col-md-4">
                        <div
                          onClick={() => setFormat(fmt.id)}
                          className={`cw-choice-card-box ${format === fmt.id ? 'active' : ''}`}
                        >
                          <i className={`bi ${fmt.icon} fs-4 text-warning mb-2 d-block`}></i>
                          <h6 className="font-serif fs-6 mb-1 text-dark">{fmt.label}</h6>
                          <small className="text-muted" style={{ fontSize: '0.72rem', lineHeight: '1.4', display: 'block' }}>
                            {fmt.desc}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cw-form-group mb-0">
                    <label className="cw-form-label">Preferred Date</label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="cw-modern-input"
                    />
                    <small className="text-muted d-block mt-1">Our coordinator will confirm exact time availability.</small>
                  </div>
                </div>

                {/* Step 6: Contact Details */}
                <div className="cw-configurator-card mb-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="cw-brand-symbol" style={{ width: 26, height: 26, fontSize: '0.75rem' }}>6</span>
                    <h4 className="font-serif fs-4 mb-0 text-dark">Your Contact Information</h4>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Full Name <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="cw-modern-input"
                          placeholder="e.g. Priya Sharma"
                          required
                        />
                        {validated && !fullName && (
                          <div className="text-danger small mt-1 ms-2">Name is required.</div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Email Address <span className="text-danger">*</span></label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="cw-modern-input"
                          placeholder="priya@domain.com"
                          required
                        />
                        {validated && !email && (
                          <div className="text-danger small mt-1 ms-2">Valid email required.</div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Phone Number <span className="text-danger">*</span></label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="cw-modern-input"
                          placeholder="+91 98765 43210"
                          required
                        />
                        {validated && !phone && (
                          <div className="text-danger small mt-1 ms-2">Phone number required.</div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="cw-form-group">
                        <label className="cw-form-label">Property Location <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="cw-modern-input"
                          placeholder="e.g. Kakkanad, Kochi (or your Kerala location)"
                          required
                        />
                        {validated && !location && (
                          <div className="text-danger small mt-1 ms-2">Property location required.</div>
                        )}
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="cw-form-group mb-0">
                        <label className="cw-form-label">Special Architectural Notes / Blueprints</label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="cw-modern-textarea"
                          rows="3"
                          placeholder="Share any specific requirements, current construction stage, or target handover month..."
                        ></textarea>
                      </div>
                    </div>

                    {/* Prominent Primary Submit Button directly at the end of the form */}
                    <div className="col-12 mt-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="cw-pill-cta-btn w-100 py-3 justify-content-center"
                        style={{ fontSize: '1rem' }}
                      >
                        <span>{submitting ? 'Confirming Booking...' : 'Confirm Consultation Booking'}</span>
                        <i className="bi bi-arrow-up-right ms-2"></i>
                      </button>
                      <small className="text-muted d-block text-center mt-2" style={{ fontSize: '0.75rem' }}>
                        <i className="bi bi-shield-check text-success me-1"></i>
                        Zero obligation &bull; Strictly confidential &bull; Principal Architect reviews within 24 hours
                      </small>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Sticky Summary Card */}
            <div className="col-lg-4">
              <div
                className="cw-configurator-card position-sticky"
                style={{
                  top: '6.5rem',
                  backgroundColor: '#1A1A18',
                  color: '#FFFFFF',
                  border: '1px solid rgba(177, 138, 98, 0.3)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)'
                }}
              >
                <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-4" style={{ borderColor: 'rgba(255, 255, 255, 0.12)' }}>
                  <div>
                    <span className="small text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'rgba(255, 255, 255, 0.55)' }}>LIVE SUMMARY</span>
                    <h5 className="font-serif fs-4 mb-0 text-white">Project Blueprint</h5>
                  </div>
                  <span className="badge rounded-pill fw-normal" style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#FFFFFF', border: '1px solid rgba(255, 255, 255, 0.18)', fontSize: '0.72rem' }}>
                    Complimentary
                  </span>
                </div>

                <div className="mb-3">
                  <small className="text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.55)' }}>Property Type</small>
                  <div className="text-white fw-medium fs-6">{propertyType}</div>
                </div>

                <div className="mb-3">
                  <small className="text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.55)' }}>Spaces Included</small>
                  <div className="d-flex flex-wrap gap-1 mt-1">
                    {selectedSpaces.map(sp => (
                      <span
                        key={sp}
                        className="px-2 py-1 rounded-pill text-white"
                        style={{
                          background: 'rgba(255, 255, 255, 0.12)',
                          border: '1px solid rgba(255, 255, 255, 0.22)',
                          fontSize: '0.78rem',
                          lineHeight: '1.2'
                        }}
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.55)' }}>Design Aesthetic</small>
                  <div className="text-white small fw-medium">{aestheticStyle}</div>
                </div>

                <div className="mb-3">
                  <small className="text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.55)' }}>Investment Bracket</small>
                  <div className="text-white small fw-medium">{budgetTier}</div>
                </div>

                <div className="mb-4">
                  <small className="text-uppercase d-block mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.55)' }}>Meeting Format</small>
                  <div className="text-white small">{format}</div>
                </div>

                <div className="p-3 rounded-4 mb-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div className="d-flex align-items-center gap-2 text-white small mb-1">
                    <i className="bi bi-shield-check text-warning"></i>
                    <strong>Craftwel 45-Day Delivery Assurance</strong>
                  </div>
                  <small className="d-block" style={{ fontSize: '0.72rem', lineHeight: '1.4', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Guaranteed 45-day turnkey delivery, 3D render preview, physical material touch session at our studio, and transparent pricing.
                  </small>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="cw-pill-cta-btn w-100 py-3 justify-content-center"
                >
                  <span>{submitting ? 'Confirming...' : 'Confirm Consultation Booking'}</span>
                  <i className="bi bi-arrow-up-right"></i>
                </button>

                <small className="text-secondary d-block text-center mt-2" style={{ fontSize: '0.72rem' }}>
                  <i className="bi bi-lock me-1"></i>Zero obligation &bull; Strictly confidential
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
