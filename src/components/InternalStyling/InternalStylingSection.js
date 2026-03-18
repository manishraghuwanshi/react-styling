import React, { useState } from 'react';
import SectionHero from '../Shared/SectionHero';
import CodeBlock from '../Shared/CodeBlock';

/* ═══════════════════════════════════════════════════════════
   INTERNAL STYLING  —  <style> block injected into <head>
   In React, we simulate this by injecting a <style> tag
   in useEffect, or by writing component-scoped CSS modules.
   This section uses a <style> JSX tag (React 17+ / emotion-free)
   + CSS Module (.module.css) to show both internal approaches.
   ═══════════════════════════════════════════════════════════ */

// ── Internal styles via JSX template literal ──
const internalCSS = `
  .int-hero-card {
    background: linear-gradient(135deg, rgba(34,211,238,0.1), rgba(34,211,238,0.04));
    border: 1px solid rgba(34,211,238,0.3);
    border-radius: 16px;
    padding: 1.75rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .int-hero-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(34,211,238,0.15);
  }
  .int-hero-card::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 120px; height: 120px;
    border-radius: 50%;
    background: rgba(34,211,238,0.08);
    pointer-events: none;
  }
  .int-tag-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0.28rem 0.7rem;
    border-radius: 999px;
    font-size: 0.7rem;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    letter-spacing: 0.05em;
    margin: 0.2rem;
    cursor: default;
    transition: transform 0.15s ease;
  }
  .int-tag-chip:hover { transform: scale(1.05); }
  .int-tag-chip.cyan   { background: rgba(34,211,238,0.12); border: 1px solid rgba(34,211,238,0.35); color: #22d3ee; }
  .int-tag-chip.teal   { background: rgba(45,212,191,0.12); border: 1px solid rgba(45,212,191,0.35); color: #2dd4bf; }
  .int-tag-chip.sky    { background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.35); color: #38bdf8; }
  .int-stat-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin: 1.5rem 0;
  }
  .int-stat-box {
    text-align: center;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    padding: 1.25rem 1rem;
    transition: border-color 0.2s ease;
  }
  .int-stat-box:hover { border-color: rgba(34,211,238,0.35); }
  .int-stat-box .num {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 900;
    color: #22d3ee;
    line-height: 1;
    display: block;
  }
  .int-stat-box .lbl {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #8b8a9e;
    display: block;
    margin-top: 0.3rem;
  }
  .int-toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1rem;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    margin-bottom: 0.5rem;
    transition: border-color 0.2s ease;
  }
  .int-toggle-row:hover { border-color: rgba(34,211,238,0.2); }
  .int-toggle-row .row-label {
    font-size: 0.85rem;
    color: #f1f0f5;
    font-family: 'DM Sans', sans-serif;
  }
  .int-toggle-switch {
    width: 42px; height: 24px;
    border-radius: 999px;
    position: relative;
    cursor: pointer;
    border: none;
    transition: background 0.25s ease;
  }
  .int-toggle-switch.on  { background: #22d3ee; }
  .int-toggle-switch.off { background: rgba(255,255,255,0.12); }
  .int-toggle-switch::after {
    content: '';
    position: absolute;
    top: 3px;
    width: 18px; height: 18px;
    border-radius: 50%;
    background: white;
    transition: left 0.25s ease;
  }
  .int-toggle-switch.on::after  { left: 21px; }
  .int-toggle-switch.off::after { left: 3px; }
  .int-notification {
    display: flex;
    align-items: flex-start;
    gap: 0.85rem;
    padding: 1rem 1.2rem;
    border-radius: 12px;
    margin-bottom: 0.75rem;
    animation: fadeInUp 0.3s ease both;
  }
  .int-notification.info    { background: rgba(34,211,238,0.08);  border: 1px solid rgba(34,211,238,0.25); }
  .int-notification.success { background: rgba(74,222,128,0.08);  border: 1px solid rgba(74,222,128,0.25); }
  .int-notification.warning { background: rgba(251,191,36,0.08);  border: 1px solid rgba(251,191,36,0.25); }
  .int-notification.error   { background: rgba(248,113,113,0.08); border: 1px solid rgba(248,113,113,0.25); }
  .int-notification .icon   { font-size: 1.1rem; flex-shrink: 0; margin-top: 1px; }
  .int-notification .msg    { font-size: 0.83rem; color: #c9c8d8; line-height: 1.5; }
  .int-notification .msg strong { color: #f1f0f5; }
`;

// Toggle setting item
function ToggleRow({ label, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="int-toggle-row">
      <span className="row-label">{label}</span>
      <button className={`int-toggle-switch ${on ? 'on' : 'off'}`} onClick={() => setOn(p => !p)} />
    </div>
  );
}

export default function InternalStylingSection() {
  const wrap = { maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' };
  const sectionTitle = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#f1f0f5',
    marginBottom: '0.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #22d3ee',
    display: 'inline-block',
  };
  const prose = { fontSize: '0.92rem', color: '#8b8a9e', lineHeight: 1.8, marginBottom: '2rem', maxWidth: '640px' };
  const divider = { border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', margin: '2.5rem 0' };
  const grid2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' };

  const notifications = [
    { type: 'info',    icon: 'ℹ️', msg: <><strong>Info:</strong> Internal CSS is scoped to a single file or component.</> },
    { type: 'success', icon: '✅', msg: <><strong>Success:</strong> Pseudo-classes like :hover work perfectly here!</> },
    { type: 'warning', icon: '⚠️', msg: <><strong>Warning:</strong> Naming collisions can occur without prefixing.</> },
    { type: 'error',   icon: '❌', msg: <><strong>Note:</strong> Avoid deeply nested selectors — keep it flat.</> },
  ];

  return (
    <section>
      {/* Inject internal styles into the document */}
      <style>{internalCSS}</style>

      <SectionHero
        number="Section 02"
        title="Internal Styling"
        subtitle="Write CSS inside a <style> block (or .module.css files in React). Supports full CSS: pseudo-classes, media queries, keyframes, and cascading rules."
        color="#22d3ee"
        tag="<style> block"
      />

      <div style={wrap}>
        <h2 style={sectionTitle}>What is Internal Styling?</h2>
        <p style={prose}>
          Internal styling places CSS rules inside a <code style={{ color: '#22d3ee', fontFamily: 'monospace' }}>&lt;style&gt;</code> tag (in HTML) or a
          <code style={{ color: '#22d3ee', fontFamily: 'monospace' }}> .module.css</code> file (in React). In React, you can also inject a
          <code style={{ color: '#22d3ee', fontFamily: 'monospace' }}> &lt;style&gt;</code> tag using a JSX template literal. Unlike inline styles, you
          get full CSS support — hover, focus, animations, media queries, and more.
        </p>

        <CodeBlock
          title="InternalStylingSection.js — injecting a <style> tag"
          language="jsx"
          code={`// ── Option 1: JSX style tag (React render) ──
const internalCSS = \`
  .int-hero-card {
    background: linear-gradient(135deg, rgba(34,211,238,0.1), ...);
    border-radius: 16px;
    transition: transform 0.25s ease;
  }
  .int-hero-card:hover {
    transform: translateY(-4px); /* :hover works! */
  }
\`;

export default function Component() {
  return (
    <>
      <style>{internalCSS}</style>  {/* ← injects into <head> */}
      <div className="int-hero-card">...</div>
    </>
  );
}

// ── Option 2: CSS Modules (.module.css) ──
// Button.module.css
.button { background: #22d3ee; border-radius: 8px; }
.button:hover { opacity: 0.85; }

// Button.jsx
import styles from './Button.module.css';
<button className={styles.button}>Click</button>`}
        />

        <hr style={divider} />

        {/* ── Demo Components ── */}
        <h2 style={sectionTitle}>Live Demos</h2>
        <p style={prose}>Every component below is styled using the <code style={{ color: '#22d3ee', fontFamily: 'monospace' }}>internalCSS</code> string above — no external files.</p>

        {/* Stat grid */}
        <div className="int-stat-grid" style={{ marginBottom: '2rem' }}>
          {[['128', 'Classes'], ['64px', 'Base Grid'], ['12ms', 'Parse Time']].map(([n, l]) => (
            <div key={l} className="int-stat-box">
              <span className="num">{n}</span>
              <span className="lbl">{l}</span>
            </div>
          ))}
        </div>

        <div style={grid2}>
          {/* Hero card */}
          <div className="int-hero-card">
            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.05rem', fontWeight: 700, color: '#f1f0f5', marginBottom: '0.5rem' }}>
              Internal Style Card
            </p>
            <p style={{ fontSize: '0.82rem', color: '#8b8a9e', lineHeight: 1.6, marginBottom: '1rem' }}>
              This card uses a CSS class from the internal &lt;style&gt; tag, so :hover and ::before work natively.
            </p>
            <div>
              {['React', 'CSS', 'Internal', 'Pseudo'].map(t => (
                <span key={t} className={`int-tag-chip ${['cyan','teal','sky','cyan'][Math.floor(Math.random()*3)]}`}>◆ {t}</span>
              ))}
            </div>
          </div>

          {/* Settings panel */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.05rem', fontWeight: 700, color: '#f1f0f5', marginBottom: '1rem' }}>
              Settings Panel
            </p>
            <ToggleRow label="Dark Mode" defaultOn={true} />
            <ToggleRow label="Notifications" defaultOn={true} />
            <ToggleRow label="Auto Updates" />
            <ToggleRow label="Analytics" />
          </div>
        </div>

        {/* Notifications */}
        <h2 style={{ ...sectionTitle, marginTop: '1rem' }}>Notification States</h2>
        <p style={prose}>Each variant uses a CSS class defined in the internal stylesheet above.</p>
        {notifications.map(({ type, icon, msg }) => (
          <div key={type} className={`int-notification ${type}`}>
            <span className="icon">{icon}</span>
            <span className="msg">{msg}</span>
          </div>
        ))}

        <hr style={divider} />

        <h2 style={sectionTitle}>Internal vs Inline vs External</h2>
        {[
          ['Pseudo-classes', '❌ Inline', '✅ Internal', '✅ External'],
          ['Media queries', '❌ Inline', '✅ Internal', '✅ External'],
          ['Keyframes', '❌ Inline', '✅ Internal', '✅ External'],
          ['Scoped to file', '✅ Inline', '⚠️ Internal', '❌ External'],
          ['Dynamic values', '✅ Inline', '⚠️ Partially', '❌ External'],
          ['Reusable', '❌ Inline', '⚠️ Partially', '✅ External'],
        ].map(([feature, ...vals]) => (
          <div key={feature} style={{
            display: 'flex', gap: '1rem', padding: '0.75rem 1rem',
            marginBottom: '0.4rem', background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px',
            alignItems: 'center', flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: '0.82rem', color: '#f1f0f5', minWidth: '160px', fontWeight: 500 }}>{feature}</span>
            {vals.map(v => (
              <span key={v} style={{
                fontSize: '0.75rem', fontFamily: 'monospace', padding: '0.2rem 0.55rem',
                borderRadius: '4px', background: 'rgba(255,255,255,0.05)', color: v.startsWith('✅') ? '#4ade80' : v.startsWith('❌') ? '#f87171' : '#fbbf24',
              }}>{v}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
