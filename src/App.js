import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Shared/Navbar';
import './App.css';

const InlineStylingSection    = lazy(() => import('./components/InlineStyling/InlineStylingSection'));
const InternalStylingSection  = lazy(() => import('./components/InternalStyling/InternalStylingSection'));
const ExternalStylingSection  = lazy(() => import('./components/ExternalStyling/ExternalStylingSection'));
const StyledComponentsSection = lazy(() => import('./components/StyledComponents/StyledComponentsSection'));
const TailwindStylingSection  = lazy(() => import('./components/TailwindStyling/TailwindStylingSection'));

function LoadingSpinner() {
  return (
    <div className="app-loading">
      <div className="app-loading__spinner" />
      <span className="app-loading__text">Loading section…</span>
    </div>
  );
}

function AppContent() {
  const { activeSection } = useApp();

  const sectionMap = {
    inline:   <InlineStylingSection />,
    internal: <InternalStylingSection />,
    external: <ExternalStylingSection />,
    styled:   <StyledComponentsSection />,
    tailwind: <TailwindStylingSection />,
  };

  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Suspense fallback={<LoadingSpinner />}>
          <div className="app-section-container" key={activeSection}>
            {sectionMap[activeSection]}
          </div>
        </Suspense>
      </main>
      <footer className="app-footer">
        <p className="app-footer__text">
          <span className="app-footer__logo">⬡</span>
          ReactStyle Guide — covering <strong>Inline</strong>, <strong>Internal</strong>, <strong>External</strong>,{' '}
          <strong>Styled Components</strong> &amp; <strong>Tailwind CSS</strong>
        </p>
        <p className="app-footer__sub">Built with React 18 · styled-components · Tailwind CSS 3</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
