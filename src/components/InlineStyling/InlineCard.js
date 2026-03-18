import React, { useState } from 'react';

export default function InlineCard({ accentColor = '#f472b6' }) {
  const [hovered, setHovered] = useState(false);

  const card = {
    background: hovered ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
    border: `1px solid ${hovered ? accentColor : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '16px',
    padding: '1.5rem',
    transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
    boxShadow: hovered ? `0 12px 40px ${accentColor}33` : '0 4px 20px rgba(0,0,0,0.3)',
    transition: 'all 0.25s ease',
    cursor: 'default',
  };

  const icon = {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: `${accentColor}22`,
    border: `1px solid ${accentColor}55`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.3rem',
    marginBottom: '1rem',
  };

  const title = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#f1f0f5',
    marginBottom: '0.4rem',
  };

  const body = {
    fontSize: '0.82rem',
    color: '#8b8a9e',
    lineHeight: 1.6,
    marginBottom: '1rem',
  };

  const tag = {
    display: 'inline-block',
    padding: '0.2rem 0.6rem',
    background: `${accentColor}18`,
    border: `1px solid ${accentColor}44`,
    color: accentColor,
    borderRadius: '999px',
    fontSize: '0.68rem',
    fontFamily: 'monospace',
    letterSpacing: '0.05em',
  };

  return (
    <div
      style={card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={icon}>✦</div>
      <p style={title}>Inline Card</p>
      <p style={body}>All styles on this card are written as JS objects — zero CSS files involved.</p>
      <span style={tag}>{'style={{ ... }}'}</span>
    </div>
  );
}
