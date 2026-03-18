import React from 'react';
import './ExternalCard.css';

export default function ExternalCard({ title, body, variant = 'green', icon = '✦' }) {
  return (
    <div className={`ext-card ext-card--${variant}`}>
      <div className="ext-card__icon">{icon}</div>
      <h3 className="ext-card__title">{title}</h3>
      <p className="ext-card__body">{body}</p>
      <div className="ext-card__footer">
        <span className="ext-card__tag">.ext-card--{variant}</span>
      </div>
    </div>
  );
}
