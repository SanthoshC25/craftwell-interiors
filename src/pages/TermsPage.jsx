import React from 'react';

export default function TermsPage() {
  return (
    <div className="cw-terms-page">
      <header
        className="text-white position-relative"
        style={{
          padding: '10rem 0 4rem',
          background: "linear-gradient(180deg, rgba(29, 29, 27, 0.88) 0%, rgba(29, 29, 27, 0.96) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80') center/cover no-repeat"
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <h1 className="cw-display-2 text-white">Terms of Service</h1>
          <p className="text-white-50">Last updated: November 2026</p>
        </div>
      </header>

      <main className="container py-5 my-4">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <h3 className="font-serif fs-3 mb-3">1. Scope of Engagement</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Craftwel Interiors provides architectural design, 3D visualization, material curation, custom carpentry, and turnkey interior contracting. Every formal project commences following an approved Bill of Quantities (BOQ) and bilateral agreement.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">2. Intellectual Property of Designs & Blueprints</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              All 3D renderings, CAD architectural plans, bespoke joinery blueprints, and custom lighting designs produced by Craftwel Interiors remain the creative property of Craftwel Interiors until full milestone contractual settlement.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">3. Milestone Payments & Execution Schedules</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Our turnkey execution operates on strictly staged milestones (e.g. Design Freeze, Civil Execution, Factory Dispatch, and Handover). Material procurement and factory dispatch commence strictly upon milestone clearance to ensure uninterrupted on-site workflow.
            </p>

            <h3 className="font-serif fs-3 mt-4 mb-3">4. 45-Day Handover & Warranty Terms</h3>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Craftwel Interiors guarantees on-time project execution under our 45-day turnkey handover guarantee for enrolled 2BHK and 3BHK packages across Kerala, backed by verified quality standards and manufacturer hardware warranties.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
