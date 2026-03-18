import React, { useState } from 'react';
import SectionHero from '../Shared/SectionHero';
import CodeBlock from '../Shared/CodeBlock';
import ExternalCard from './ExternalCard';
import ExternalForm from './ExternalForm';
import ExternalTabs from './ExternalTabs';
import './ExternalStylingSection.css';

export default function ExternalStylingSection() {
  const [activeTab, setActiveTab] = useState('components');

  return (
    <section className="ext-section">
      <SectionHero
        number="Section 03"
        title="External Styling"
        subtitle="Separate CSS files imported into React components. The industry standard — enables full CSS power, reusability, and separation of concerns."
        color="#4ade80"
        tag="import './Component.css'"
      />

      <div className="ext-wrap">
        <div className="ext-intro">
          <h2 className="ext-section-title">What is External Styling?</h2>
          <p className="ext-prose">
            External styling separates your CSS into dedicated <code className="ext-code">.css</code> files and imports them into React components.
            This is the most widely-used approach — you get the full power of CSS (pseudo-classes, animations, media queries, CSS variables)
            with clean separation of concerns. Webpack (CRA/Vite) bundles all imported CSS into the final build.
          </p>
        </div>

        <CodeBlock
          title="Importing an external stylesheet"
          language="jsx"
          code={`// ── ExternalCard.jsx ──
import React from 'react';
import './ExternalCard.css';       // ← import the CSS file

export default function ExternalCard({ title, body, variant }) {
  return (
    <div className={\`ext-card ext-card--\${variant}\`}>
      <div className="ext-card__icon">✦</div>
      <h3 className="ext-card__title">{title}</h3>
      <p className="ext-card__body">{body}</p>
    </div>
  );
}

// ── ExternalCard.css ──
.ext-card {
  background: rgba(255,255,255,0.04);
  border-radius: 16px;
  padding: 1.5rem;
  transition: transform 0.25s ease;
}
.ext-card:hover { transform: translateY(-4px); } /* ← pseudo-class */
.ext-card--green { border: 1px solid rgba(74,222,128,0.3); }
.ext-card--blue  { border: 1px solid rgba(34,211,238,0.3); }

@media (max-width: 640px) {         /* ← media queries */
  .ext-card { padding: 1rem; }
}`}
        />

        {/* Tabs navigation */}
        <ExternalTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'components' && (
          <div className="ext-demo-grid">
            <ExternalCard
              title="BEM Naming"
              body="Block__Element--Modifier — the gold standard for scalable CSS class naming in external stylesheets."
              variant="green"
              icon="🧱"
            />
            <ExternalCard
              title="CSS Variables"
              body="External CSS files can freely use :root custom properties, enabling global theming without JS."
              variant="cyan"
              icon="🎨"
            />
            <ExternalCard
              title="Pseudo-classes"
              body=":hover, :focus, :active, :nth-child — the full CSS toolkit available with external files."
              variant="purple"
              icon="⚡"
            />
            <ExternalCard
              title="Animations"
              body="@keyframes, animation-delay, animation-fill-mode — impossible with inline styles, easy with external CSS."
              variant="pink"
              icon="🎬"
            />
          </div>
        )}

        {activeTab === 'form' && <ExternalForm />}

        {activeTab === 'patterns' && (
          <div className="ext-patterns">
            <h3 className="ext-sub-title">CSS Architecture Patterns</h3>
            {[
              { name: 'BEM', desc: 'Block__Element--Modifier. Predictable, scalable naming for large apps.', example: '.card__title--highlighted' },
              { name: 'CSS Modules', desc: 'Scoped class names auto-generated at build time. Zero class collisions.', example: "import styles from './Card.module.css'" },
              { name: 'ITCSS', desc: 'Inverted Triangle CSS — layer specificity from generic to explicit.', example: 'Settings → Tools → Generic → Elements' },
              { name: 'SMACSS', desc: 'Scalable Modular Architecture: Base, Layout, Module, State, Theme.', example: '.is-active, .has-error' },
              { name: 'Atomic CSS', desc: 'Single-purpose utility classes. Similar philosophy to Tailwind.', example: '.mt-4, .text-center, .flex' },
            ].map(({ name, desc, example }) => (
              <div key={name} className="ext-pattern-row">
                <div className="ext-pattern-name">{name}</div>
                <div className="ext-pattern-desc">{desc}</div>
                <code className="ext-pattern-example">{example}</code>
              </div>
            ))}
          </div>
        )}

        <div className="ext-file-structure">
          <h3 className="ext-sub-title">Recommended File Structure</h3>
          <div className="ext-tree">
            {[
              { depth: 0, icon: '📁', name: 'src/', type: 'folder' },
              { depth: 1, icon: '📁', name: 'components/', type: 'folder' },
              { depth: 2, icon: '📄', name: 'Card.jsx', type: 'jsx' },
              { depth: 2, icon: '🎨', name: 'Card.css', type: 'css', note: '← component styles' },
              { depth: 2, icon: '📄', name: 'Button.jsx', type: 'jsx' },
              { depth: 2, icon: '🎨', name: 'Button.css', type: 'css' },
              { depth: 1, icon: '📁', name: 'assets/styles/', type: 'folder' },
              { depth: 2, icon: '🎨', name: 'globals.css', type: 'css', note: '← resets, CSS vars' },
              { depth: 2, icon: '🎨', name: 'typography.css', type: 'css' },
              { depth: 2, icon: '🎨', name: 'utilities.css', type: 'css' },
            ].map((item, i) => (
              <div key={i} className="ext-tree-row" style={{ paddingLeft: `${item.depth * 1.5}rem` }}>
                <span className="ext-tree-icon">{item.icon}</span>
                <span className={`ext-tree-name ext-tree-name--${item.type}`}>{item.name}</span>
                {item.note && <span className="ext-tree-note">{item.note}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
