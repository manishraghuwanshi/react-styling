import React, { useState } from 'react';
import SectionHero from '../Shared/SectionHero';
import CodeBlock from '../Shared/CodeBlock';
import InlineCard from './InlineCard';
import InlineButton from './InlineButton';
import InlineProgressBar from './InlineProgressBar';
import InlineBadge from './InlineBadge';
import InlineProfileCard from './InlineProfileCard';

export default function InlineStylingSection() {
  const [accentColor, setAccentColor] = useState('#f472b6');

  const sectionWrap = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '3rem 2rem',
  };

  const sectionTitle = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#f1f0f5',
    marginBottom: '0.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #f472b6',
    display: 'inline-block',
  };

  const prose = {
    fontSize: '0.92rem',
    color: '#8b8a9e',
    lineHeight: 1.8,
    marginBottom: '2rem',
    maxWidth: '640px',
  };

  const proConGrid = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    marginBottom: '3rem',
  };

  const proCard = (isGood) => ({
    background: isGood ? 'rgba(74,222,128,0.06)' : 'rgba(248,113,113,0.06)',
    border: `1px solid ${isGood ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`,
    borderRadius: '12px',
    padding: '1.25rem',
  });

  const proCardTitle = (isGood) => ({
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: isGood ? '#4ade80' : '#f87171',
    marginBottom: '0.75rem',
    fontWeight: 600,
  });

  const proItem = {
    fontSize: '0.83rem',
    color: '#8b8a9e',
    padding: '0.3rem 0',
    lineHeight: 1.5,
  };

  const divider = {
    border: 'none',
    borderTop: '1px solid rgba(255,255,255,0.07)',
    margin: '2.5rem 0',
  };

  const demoGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  };

  const colorPickerRow = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '2rem',
    padding: '1rem 1.25rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
  };

  const colorLabel = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.78rem',
    color: '#8b8a9e',
  };

  return (
    <section>
      <SectionHero
        number="Section 01"
        title="Inline Styling"
        subtitle="Apply styles directly on elements via the style prop. Styles are scoped per-element and override external/internal CSS — ideal for dynamic, computed, or one-off values."
        color="#f472b6"
        tag="style={{ }}"
      />

      <div style={sectionWrap}>
        {/* ── What is Inline Styling ── */}
        <h2 style={sectionTitle}>What is Inline Styling?</h2>
        <p style={prose}>
          In React, inline styles are written as JavaScript objects passed to the <code style={{ color: '#f472b6', fontFamily: 'monospace' }}>style</code> prop.
          CSS property names use camelCase (e.g. <code style={{ color: '#f472b6', fontFamily: 'monospace' }}>backgroundColor</code> instead of <code style={{ color: '#f472b6', fontFamily: 'monospace' }}>background-color</code>),
          and values are strings or numbers. Inline styles have the highest specificity and cannot use pseudo-classes or media queries directly.
        </p>

        <CodeBlock
          title="InlineButton.jsx — inline style object"
          language="jsx"
          code={`// Styles defined as JS objects — camelCase properties
const btnStyle = {
  backgroundColor: '#f472b6',
  color: '#fff',
  padding: '0.6rem 1.5rem',
  borderRadius: '999px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: 600,
  transition: 'opacity 0.2s',
};

// Applied via the style prop
<button style={btnStyle}>Click Me</button>

// Dynamic values — computed at render time
<button style={{ ...btnStyle, backgroundColor: accentColor }}>
  Dynamic Color
</button>`}
        />

        <hr style={divider} />

        {/* ── Pro / Con ── */}
        <h2 style={sectionTitle}>Pros & Cons</h2>
        <div style={proConGrid}>
          <div style={proCard(true)}>
            <p style={proCardTitle(true)}>✓ Advantages</p>
            {['Scoped — zero class name conflicts', 'Dynamic — driven by JS state/props', 'Great for one-off computed values', 'No extra CSS files needed', 'Overrides external styles easily'].map(t => (
              <p key={t} style={proItem}>• {t}</p>
            ))}
          </div>
          <div style={proCard(false)}>
            <p style={proCardTitle(false)}>✗ Limitations</p>
            {['No pseudo-classes (:hover, :focus)', 'No media queries directly', 'Verbose for complex components', 'Can reduce readability', 'No CSS animations/keyframes'].map(t => (
              <p key={t} style={proItem}>• {t}</p>
            ))}
          </div>
        </div>

        <hr style={divider} />

        {/* ── Live Demo ── */}
        <h2 style={sectionTitle}>Live Demo — Dynamic Inline Styling</h2>
        <p style={prose}>Change the accent color below to see how inline styles react to JavaScript state in real time.</p>

        <div style={colorPickerRow}>
          <span style={colorLabel}>Accent Color:</span>
          <input
            type="color"
            value={accentColor}
            onChange={e => setAccentColor(e.target.value)}
            style={{ width: '40px', height: '32px', border: 'none', background: 'transparent', cursor: 'pointer' }}
          />
          <span style={{ ...colorLabel, color: accentColor, fontWeight: 600 }}>{accentColor}</span>
        </div>

        {/* Component demos */}
        <div style={demoGrid}>
          <InlineCard accentColor={accentColor} />
          <InlineProfileCard accentColor={accentColor} />
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <InlineButton color={accentColor} label="Primary" />
          <InlineButton color="#22d3ee" label="Secondary" />
          <InlineButton color="#4ade80" label="Success" outline />
          <InlineButton color="#f87171" label="Danger" outline />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {['React', 'Inline', 'Styles', 'Dynamic', 'camelCase'].map(text => (
            <InlineBadge key={text} text={text} color={accentColor} />
          ))}
        </div>

        <InlineProgressBar label="Completion" value={72} color={accentColor} />
        <InlineProgressBar label="Performance" value={91} color="#22d3ee" />
        <InlineProgressBar label="Bundle Size" value={44} color="#fbbf24" />

        <hr style={divider} />

        {/* ── Key Rules ── */}
        <h2 style={sectionTitle}>Key Rules to Remember</h2>
        {[
          ['camelCase properties', 'backgroundColor, borderRadius, fontSize — no hyphens'],
          ['String values', '"1rem", "solid", "#fff" — numbers auto-get px for length'],
          ['Dynamic styles', 'Compute style objects from state, props, or conditions'],
          ['Specificity', 'Inline styles override all external and internal CSS'],
          ['Limitations', 'Use state-based class toggling for :hover, :focus, @media'],
        ].map(([title, desc]) => (
          <div key={title} style={{
            display: 'flex', gap: '1rem', padding: '0.85rem 1rem',
            marginBottom: '0.5rem', background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px',
          }}>
            <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: '#f472b6', minWidth: '180px', fontWeight: 600 }}>{title}</span>
            <span style={{ fontSize: '0.82rem', color: '#8b8a9e' }}>{desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
