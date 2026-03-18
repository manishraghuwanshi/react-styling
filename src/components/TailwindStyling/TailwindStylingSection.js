import React, { useState } from 'react';
import SectionHero from '../Shared/SectionHero';
import CodeBlock from '../Shared/CodeBlock';

/* ══════════════════════════════════════════════
   All styling in this section uses Tailwind CSS
   utility classes only — zero custom CSS files.
   ══════════════════════════════════════════════ */

// ── Reusable Tailwind sub-components ──

function TWCard({ title, body, icon, colorClass, borderClass, shadowClass, delay = 0 }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 border ${borderClass} bg-white/[0.03] 
        hover:-translate-y-1.5 transition-all duration-300 cursor-default animate-slide-up`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4 ${colorClass}`}>
        {icon}
      </div>
      <h3 className="font-display font-bold text-white text-base mb-2">{title}</h3>
      <p className="text-sm text-[#8b8a9e] leading-relaxed">{body}</p>
    </div>
  );
}

function TWBadge({ label, color }) {
  const colorMap = {
    purple: 'bg-purple-500/15 border-purple-500/40 text-purple-400',
    cyan:   'bg-cyan-500/15 border-cyan-500/40 text-cyan-400',
    green:  'bg-green-500/15 border-green-500/40 text-green-400',
    yellow: 'bg-yellow-500/15 border-yellow-500/40 text-yellow-400',
    pink:   'bg-pink-500/15 border-pink-500/40 text-pink-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border ${colorMap[color] || colorMap.purple}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

function TWButton({ label, variant = 'filled', size = 'md', disabled = false, onClick }) {
  const base = 'inline-flex items-center justify-center rounded-full font-bold tracking-wide transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer border-2';
  const sizes = { sm: 'px-4 py-1.5 text-xs', md: 'px-5 py-2 text-sm', lg: 'px-7 py-3 text-base' };
  const variants = {
    filled:  'bg-purple-500 border-purple-500 text-white hover:bg-transparent hover:text-purple-400',
    outline: 'bg-transparent border-purple-500 text-purple-400 hover:bg-purple-500/10',
    ghost:   'bg-transparent border-transparent text-[#8b8a9e] hover:text-white hover:bg-white/5',
    success: 'bg-green-400/90 border-green-400 text-gray-900 hover:bg-transparent hover:text-green-400',
    danger:  'bg-red-500/15 border-red-400/40 text-red-400 hover:bg-red-500 hover:text-white',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]}`} disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}

function TWProgressBar({ label, value, colorClass, trackClass }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="font-mono text-xs text-[#8b8a9e]">{label}</span>
        <span className={`font-mono text-xs font-bold ${colorClass}`}>{value}%</span>
      </div>
      <div className={`h-1.5 rounded-full ${trackClass} overflow-hidden`}>
        <div className={`h-full rounded-full ${colorClass.replace('text-', 'bg-')} transition-all duration-1000`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function TWInput({ label, type = 'text', placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-xs uppercase tracking-widest text-[#8b8a9e] font-semibold">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#8b8a9e]/60
          outline-none focus:border-purple-500 focus:bg-purple-500/[0.04] focus:ring-2 focus:ring-purple-500/20 transition-all duration-150 w-full"
      />
    </div>
  );
}

// ── Utility reference table rows ──
const UTILITY_GROUPS = [
  { group: 'Layout',      examples: ['flex', 'grid', 'hidden', 'block', 'inline-flex', 'overflow-hidden'] },
  { group: 'Spacing',     examples: ['p-4', 'm-2', 'px-6', 'py-3', 'mt-8', 'gap-4'] },
  { group: 'Typography',  examples: ['text-sm', 'font-bold', 'tracking-wide', 'leading-relaxed', 'uppercase', 'truncate'] },
  { group: 'Colors',      examples: ['text-purple-400', 'bg-white/10', 'border-cyan-500/40', 'bg-gradient-to-r'] },
  { group: 'Sizing',      examples: ['w-full', 'h-10', 'min-w-0', 'max-w-xl', 'w-1/2', 'aspect-square'] },
  { group: 'Borders',     examples: ['rounded-2xl', 'border', 'border-2', 'rounded-full', 'border-dashed'] },
  { group: 'Effects',     examples: ['shadow-lg', 'opacity-50', 'blur-sm', 'backdrop-blur-md', 'ring-2'] },
  { group: 'Transitions', examples: ['transition-all', 'duration-300', 'ease-in-out', 'animate-pulse', 'delay-150'] },
  { group: 'Responsive',  examples: ['sm:text-lg', 'md:grid-cols-2', 'lg:flex', 'xl:p-8', 'max-lg:hidden'] },
  { group: 'States',      examples: ['hover:bg-purple-500', 'focus:ring-2', 'active:scale-95', 'disabled:opacity-40', 'group-hover:text-white'] },
];

export default function TailwindStylingSection() {
  const [activeGroup, setActiveGroup] = useState('Layout');

  const activeRow = UTILITY_GROUPS.find(g => g.group === activeGroup);

  return (
    <section>
      <SectionHero
        number="Section 05"
        title="Tailwind CSS"
        subtitle="Utility-first CSS framework — compose designs directly in JSX using small, single-purpose classes. No custom CSS files needed."
        color="#a855f7"
        tag="className='utility classes'"
      />

      <div className="max-w-[900px] mx-auto px-8 py-12">

        {/* ── Intro ── */}
        <h2 className="font-display font-bold text-2xl text-white border-b-2 border-purple-500 inline-block pb-2 mb-4">
          What is Tailwind CSS?
        </h2>
        <p className="text-sm text-[#8b8a9e] leading-relaxed mb-8 max-w-2xl">
          Tailwind provides thousands of pre-built utility classes — each doing one CSS thing. You compose them directly
          in your <code className="font-mono text-purple-400 bg-purple-400/10 px-1.5 py-0.5 rounded text-xs">className</code> prop.
          No naming, no separate CSS files — styles live right where your HTML is. Tailwind purges unused classes at build time,
          resulting in tiny CSS bundles.
        </p>

        <CodeBlock
          title="Tailwind in React — className composition"
          language="jsx"
          code={`// ── Basic usage — utility classes in className ──
<div className="flex items-center gap-4 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-purple-500/50 transition-all">
  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
    ✦
  </div>
  <div>
    <h3 className="font-bold text-white text-base">Card Title</h3>
    <p className="text-sm text-gray-400">Subtitle here</p>
  </div>
</div>

// ── Responsive utilities ──
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>

// ── Conditional classes (with clsx / template literal) ──
<button
  className={\`px-5 py-2 rounded-full font-bold transition-all
    \${isActive
      ? 'bg-purple-500 text-white'
      : 'bg-transparent border border-purple-500 text-purple-400'
    }\`}
>
  Toggle
</button>

// ── Arbitrary values ──
<div className="bg-[#1a1a2e] text-[13px] w-[340px] mt-[42px]">
  Escape hatch for custom one-off values
</div>`}
        />

        <hr className="border-none border-t border-white/[0.07] my-10" />

        {/* ── Card demos ── */}
        <h2 className="font-display font-bold text-2xl text-white border-b-2 border-purple-500 inline-block pb-2 mb-4">
          Component Demos
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <TWCard title="Layout" body="flex, grid, gap, overflow — compose complex layouts with tiny classes." icon="📐" colorClass="bg-purple-500/15 text-purple-400" borderClass="border-purple-500/25" delay={0} />
          <TWCard title="Spacing" body="p-4, m-2, px-6 — precise padding and margin without writing a single line of CSS." icon="↔️" colorClass="bg-cyan-500/15 text-cyan-400" borderClass="border-cyan-500/25" delay={100} />
          <TWCard title="Responsive" body="sm:, md:, lg: breakpoint prefixes apply styles at specific screen widths." icon="📱" colorClass="bg-green-500/15 text-green-400" borderClass="border-green-500/25" delay={200} />
          <TWCard title="Dark Mode" body="dark: prefix — Tailwind handles dark mode automatically via class or media." icon="🌙" colorClass="bg-yellow-500/15 text-yellow-400" borderClass="border-yellow-500/25" delay={300} />
        </div>

        {/* ── Buttons ── */}
        <h2 className="font-display font-bold text-2xl text-white border-b-2 border-purple-500 inline-block pb-2 mb-4">
          Buttons (Tailwind only)
        </h2>

        <div className="flex flex-wrap gap-3 mb-4">
          <TWButton label="Filled" variant="filled" />
          <TWButton label="Outline" variant="outline" />
          <TWButton label="Ghost" variant="ghost" />
          <TWButton label="Success" variant="success" />
          <TWButton label="Danger" variant="danger" />
        </div>
        <div className="flex flex-wrap gap-3 mb-8">
          <TWButton label="Small" variant="filled" size="sm" />
          <TWButton label="Default" variant="filled" />
          <TWButton label="Large" variant="filled" size="lg" />
          <TWButton label="Disabled" variant="filled" disabled />
        </div>

        {/* ── Badges + Inputs ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
            <h3 className="font-display font-bold text-white text-base mb-3">Badge Components</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {[['React',    'purple'], ['Tailwind', 'cyan'], ['Vite',     'green'],
                ['TypeScript','yellow'], ['Vercel',   'pink']].map(([l, c]) => (
                <TWBadge key={l} label={l} color={c} />
              ))}
            </div>
            <TWProgressBar label="Proficiency" value={88} colorClass="text-purple-400" trackClass="bg-purple-500/10" />
            <TWProgressBar label="Bundle Size" value={42} colorClass="text-cyan-400" trackClass="bg-cyan-500/10" />
            <TWProgressBar label="Dev Speed"   value={95} colorClass="text-green-400" trackClass="bg-green-500/10" />
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
            <h3 className="font-display font-bold text-white text-base mb-3">Form Inputs</h3>
            <div className="flex flex-col gap-3">
              <TWInput label="Username" placeholder="alex_rivers" />
              <TWInput label="Email" type="email" placeholder="alex@example.com" />
              <TWInput label="Password" type="password" placeholder="••••••••" />
              <TWButton label="Sign In →" variant="filled" />
            </div>
          </div>
        </div>

        <hr className="border-none border-t border-white/[0.07] my-10" />

        {/* ── Utility Reference ── */}
        <h2 className="font-display font-bold text-2xl text-white border-b-2 border-purple-500 inline-block pb-2 mb-4">
          Utility Class Reference
        </h2>
        <p className="text-sm text-[#8b8a9e] leading-relaxed mb-6 max-w-2xl">
          Select a category to explore the utility classes available in each group.
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {UTILITY_GROUPS.map(({ group }) => (
            <button
              key={group}
              onClick={() => setActiveGroup(group)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-150 border
                ${activeGroup === group
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-400'
                  : 'bg-transparent border-white/[0.06] text-[#8b8a9e] hover:border-white/20 hover:text-white'
                }`}
            >
              {group}
            </button>
          ))}
        </div>

        {activeRow && (
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5 animate-fade-in mb-8">
            <p className="font-mono text-xs text-purple-400 uppercase tracking-widest font-semibold mb-3">{activeRow.group} utilities</p>
            <div className="flex flex-wrap gap-2">
              {activeRow.examples.map(cls => (
                <code key={cls} className="font-mono text-xs bg-white/[0.05] border border-white/[0.08] px-2.5 py-1 rounded-md text-[#c9d1d9] hover:border-purple-500/40 hover:text-purple-300 transition-colors cursor-pointer">
                  {cls}
                </code>
              ))}
            </div>
          </div>
        )}

        {/* ── Comparison ── */}
        <h2 className="font-display font-bold text-2xl text-white border-b-2 border-purple-500 inline-block pb-2 mb-5">
          Tailwind vs Other Approaches
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08]">
                {['Feature', 'Inline', 'External CSS', 'Styled Comp.', 'Tailwind'].map(h => (
                  <th key={h} className="text-left py-3 px-4 font-mono text-xs uppercase tracking-wider text-[#8b8a9e]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Pseudo-classes',    '❌', '✅', '✅', '✅'],
                ['Media queries',     '❌', '✅', '✅', '✅'],
                ['Scoped styles',     '✅', '❌', '✅', '⚠️'],
                ['Dynamic styles',    '✅', '❌', '✅', '⚠️'],
                ['No naming',         '✅', '❌', '❌', '✅'],
                ['Bundle size',       '✅', '⚠️', '⚠️', '✅'],
                ['Design tokens',     '❌', '⚠️', '✅', '✅'],
                ['Learning curve',    'Low', 'Low', 'Med', 'Med'],
              ].map(([feat, ...vals]) => (
                <tr key={feat} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                  <td className="py-2.5 px-4 text-white text-sm font-medium">{feat}</td>
                  {vals.map((v, i) => (
                    <td key={i} className={`py-2.5 px-4 text-sm font-mono ${v === '✅' ? 'text-green-400' : v === '❌' ? 'text-red-400' : v === '⚠️' ? 'text-yellow-400' : 'text-[#8b8a9e]'}`}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
