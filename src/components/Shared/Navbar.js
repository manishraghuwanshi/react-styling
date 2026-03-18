import React from 'react';
import { useApp } from '../../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { activeSection, setActiveSection, SECTIONS, currentSection, menuOpen, setMenuOpen } = useApp();

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">⬡</span>
        <div className="navbar__title-group">
          <span className="navbar__title">ReactStyle</span>
          <span className="navbar__subtitle">Styling Mastery Guide</span>
        </div>
      </div>

      <button
        className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
        onClick={() => setMenuOpen(p => !p)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <button
              className={`navbar__link ${activeSection === s.id ? 'navbar__link--active' : ''}`}
              style={{ '--link-color': s.color, animationDelay: `${i * 0.06}s` }}
              onClick={() => { setActiveSection(s.id); setMenuOpen(false); }}
            >
              {s.label}
              {activeSection === s.id && (
                <span className="navbar__link-indicator" style={{ background: s.color }} />
              )}
            </button>
          </li>
        ))}
      </ul>

      <div className="navbar__accent" style={{ '--accent': currentSection.color }} />
    </nav>
  );
}
