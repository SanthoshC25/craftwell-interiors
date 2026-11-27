import React, { useRef } from 'react';

export default function ServiceCard({ service, onExplore }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9;
    const rotateY = ((x - centerX) / centerX) * 9;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    }
  };

  return (
    <div
      ref={cardRef}
      className="cw-service-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={service.image}
        alt={service.title}
        className="cw-service-card-bg"
        loading="lazy"
      />
      <div className="cw-service-card-gradient"></div>
      <div className="cw-service-card-content">
        <span className="cw-service-num">{service.number}</span>
        <h3 className="cw-service-title">{service.title}</h3>
        <p className="cw-service-desc">{service.shortDescription}</p>
        <button
          onClick={() => onExplore(service.id)}
          className="cw-link-arrow bg-transparent border-0 p-0 text-start"
        >
          <span>Explore Service</span>
          <i className="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </div>
  );
}
