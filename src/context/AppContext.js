import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const SECTIONS = [
  { id: 'inline',    label: '01 Inline',           color: '#f472b6' },
  { id: 'internal',  label: '02 Internal',          color: '#22d3ee' },
  { id: 'external',  label: '03 External',          color: '#4ade80' },
  { id: 'styled',    label: '04 Styled Components', color: '#fbbf24' },
  { id: 'tailwind',  label: '05 Tailwind CSS',      color: '#a855f7' },
];

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState('inline');
  const [menuOpen, setMenuOpen] = useState(false);

  const currentSection = SECTIONS.find(s => s.id === activeSection) || SECTIONS[0];

  return (
    <AppContext.Provider value={{ activeSection, setActiveSection, menuOpen, setMenuOpen, SECTIONS, currentSection }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
