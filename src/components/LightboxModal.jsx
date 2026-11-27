import React from 'react';

export default function LightboxModal({ isOpen, imageUrl, title, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="cw-modal-backdrop"
      onClick={onClose}
      style={{ zIndex: 1200 }}
    >
      <div
        className="position-relative text-center"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '90vw', maxHeight: '90vh' }}
      >
        <button
          onClick={onClose}
          className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
          style={{ zIndex: 10, padding: '0.75rem' }}
          aria-label="Close"
        ></button>
        <img
          src={imageUrl}
          alt={title || "Project preview"}
          style={{
            maxWidth: '100%',
            maxHeight: '85vh',
            objectFit: 'contain',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.75)'
          }}
        />
        {title && (
          <p className="text-white mt-3 font-serif fs-5 mb-0 text-center">
            {title}
          </p>
        )}
      </div>
    </div>
  );
}
