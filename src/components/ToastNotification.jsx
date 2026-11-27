import React from 'react';

export default function ToastNotification({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className="cw-toast">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <strong style={{ color: toast.isSuccess ? 'var(--cw-accent-bronze)' : '#DC3545', fontSize: '0.95rem' }}>
          <i className={`bi ${toast.isSuccess ? 'bi-check2-circle' : 'bi-exclamation-triangle'} me-2`}></i>
          {toast.title}
        </strong>
        <button
          type="button"
          className="btn-close btn-close-white"
          style={{ fontSize: '0.65rem' }}
          onClick={onClose}
          aria-label="Close"
        ></button>
      </div>
      <p className="mb-0" style={{ fontSize: '0.85rem', color: 'var(--cw-text-light-muted)', lineHeight: '1.5' }}>
        {toast.message}
      </p>
    </div>
  );
}
