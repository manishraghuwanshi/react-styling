import React, { useState } from 'react';

export function InlineButton({ color = '#f472b6', label = 'Button', outline = false }) {
  const [pressed, setPressed] = useState(false);

  const btn = {
    padding: '0.55rem 1.4rem',
    borderRadius: '999px',
    border: `2px solid ${color}`,
    background: outline ? 'transparent' : color,
    color: outline ? color : '#0d0d12',
    fontWeight: 700,
    fontSize: '0.82rem',
    cursor: 'pointer',
    letterSpacing: '0.04em',
    transform: pressed ? 'scale(0.96)' : 'scale(1)',
    transition: 'transform 0.1s ease, opacity 0.15s ease',
    opacity: pressed ? 0.8 : 1,
    fontFamily: "'DM Sans', sans-serif",
  };

  return (
    <button
      style={btn}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
    >
      {label}
    </button>
  );
}

export function InlineBadge({ text, color = '#f472b6' }) {
  const badge = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '0.3rem 0.75rem',
    background: `${color}15`,
    border: `1px solid ${color}40`,
    color: color,
    borderRadius: '999px',
    fontSize: '0.72rem',
    fontFamily: 'monospace',
    fontWeight: 600,
    letterSpacing: '0.04em',
  };

  const dot = {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    background: color,
  };

  return (
    <span style={badge}>
      <span style={dot} />
      {text}
    </span>
  );
}

export function InlineProgressBar({ label, value = 50, color = '#f472b6' }) {
  const wrapper = { marginBottom: '1rem' };

  const header = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.4rem',
  };

  const labelStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.72rem',
    color: '#8b8a9e',
  };

  const valueStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.72rem',
    color: color,
    fontWeight: 700,
  };

  const track = {
    height: '6px',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: '999px',
    overflow: 'hidden',
  };

  const fill = {
    width: `${value}%`,
    height: '100%',
    background: `linear-gradient(90deg, ${color}cc, ${color})`,
    borderRadius: '999px',
    boxShadow: `0 0 8px ${color}66`,
    transition: 'width 1s ease',
  };

  return (
    <div style={wrapper}>
      <div style={header}>
        <span style={labelStyle}>{label}</span>
        <span style={valueStyle}>{value}%</span>
      </div>
      <div style={track}><div style={fill} /></div>
    </div>
  );
}

export function InlineProfileCard({ accentColor = '#f472b6' }) {
  const card = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '16px',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  };

  const topRow = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
  };

  const avatar = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: `linear-gradient(135deg, ${accentColor}, #22d3ee)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    border: `2px solid ${accentColor}55`,
    flexShrink: 0,
  };

  const name = {
    fontWeight: 700,
    fontSize: '0.95rem',
    color: '#f1f0f5',
    fontFamily: "'Playfair Display', serif",
  };

  const role = {
    fontSize: '0.72rem',
    color: accentColor,
    fontFamily: 'monospace',
    letterSpacing: '0.05em',
  };

  const statsRow = {
    display: 'flex',
    gap: '1rem',
    paddingTop: '0.5rem',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  };

  const stat = { textAlign: 'center', flex: 1 };

  const statNum = {
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 700,
    fontSize: '1.1rem',
    color: '#f1f0f5',
    display: 'block',
  };

  const statLabel = {
    fontSize: '0.65rem',
    color: '#8b8a9e',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
  };

  return (
    <div style={card}>
      <div style={topRow}>
        <div style={avatar}>👤</div>
        <div>
          <p style={name}>Alex Rivers</p>
          <p style={role}>React Developer</p>
        </div>
      </div>
      <div style={statsRow}>
        {[['142', 'Projects'], ['38k', 'Commits'], ['4.9', 'Rating']].map(([n, l]) => (
          <div key={l} style={stat}>
            <span style={statNum}>{n}</span>
            <span style={statLabel}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InlineButton;
