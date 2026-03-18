import React from 'react';
import './SectionHero.css';

export default function SectionHero({ number, title, subtitle, color, tag }) {
  return (
    <div className="section-hero" style={{ '--hero-color': color }}>
      <div className="section-hero__bg" />
      <div className="section-hero__content">
        <span className="section-hero__tag">{tag}</span>
        <p className="section-hero__number">{number}</p>
        <h1 className="section-hero__title">{title}</h1>
        <p className="section-hero__subtitle">{subtitle}</p>
      </div>
      <div className="section-hero__bar" />
    </div>
  );
}
