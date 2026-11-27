import React from 'react';

export default function QuickConnectModal({ isOpen, waUrl, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="cw-modal-backdrop" onClick={onClose}>
      <div
        className="cw-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4">
          <h5 className="font-serif text-warning fs-4 mb-0">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Enquiry Received
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
            aria-label="Close"
          ></button>
        </div>

        <p className="mb-3" style={{ lineHeight: '1.7' }}>
          Thank you for reaching out to <strong>Craftwel Interiors</strong>. Your project brief has been logged into our design review queue.
        </p>
        <p className="small text-secondary mb-4" style={{ lineHeight: '1.6' }}>
          Would you like to connect immediately with our Principal Design Coordinator via WhatsApp to discuss floor plans or timelines?
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-success w-100 py-3 d-flex align-items-center justify-content-center gap-2 fs-6 mb-2"
        >
          <i className="bi bi-whatsapp fs-5"></i>
          <span>Continue to WhatsApp Chat</span>
        </a>

        <button
          onClick={onClose}
          className="btn btn-outline-secondary w-100 py-2 small text-secondary border-0 mt-2"
        >
          Close & Return to Browsing
        </button>
      </div>
    </div>
  );
}
