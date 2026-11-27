import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="cw-privacy-page">
      <header
        className="text-white position-relative"
        style={{
          padding: '10rem 0 4rem',
          background: "linear-gradient(180deg, rgba(29, 29, 27, 0.88) 0%, rgba(29, 29, 27, 0.96) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80') center/cover no-repeat"
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <h1 className="cw-display-2 text-white">Privacy Policy</h1>
          <p className="text-white-50">Last updated: November 2026</p>
        </div>
      </header>

      <main className="container py-5 my-4">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <h3 className="font-serif fs-3 mb-3">1. Information We Collect</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              At Craftwel Interiors, we respect your right to privacy. When you request a consultation, submit a project brief, or communicate with our designers via telephone or WhatsApp, we collect information such as your name, email address, telephone number, property location, and spatial requirements.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">2. How We Use Your Spatial & Contact Data</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Your project information is used exclusively to evaluate spatial feasibility, provide customized architectural proposals, coordinate site walkthroughs, and deliver contractual turnkey services. We never sell or license your contact details to third-party telemarketers.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">3. Blueprint & Property Confidentiality</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              We treat client residential floor plans, gated villa addresses, security layout details, and private residence photographs with high confidentiality. Portfolio images are published strictly with client consent or under strict anonymization.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">4. Contacting Our Data Officer</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              If you have any questions regarding your privacy rights, please contact us at: craftwelinteriors@gmail.com.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
