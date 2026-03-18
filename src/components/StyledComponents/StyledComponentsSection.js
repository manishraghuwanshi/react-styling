import React, { useState } from 'react';
import styled, { keyframes, css, ThemeProvider } from 'styled-components';
import SectionHero from '../Shared/SectionHero';
import CodeBlock from '../Shared/CodeBlock';

/* ══════════════════════════════════════════════
   All styles below use styled-components
   ══════════════════════════════════════════════ */

// ── Keyframe animations ──
const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.3); }
  50%       { box-shadow: 0 0 48px rgba(251,191,36,0.6), 0 0 80px rgba(251,191,36,0.2); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`;

// ── Themes ──
const darkTheme = {
  bg: '#0d0d12',
  surface: '#16161f',
  border: 'rgba(255,255,255,0.08)',
  text: '#f1f0f5',
  textMuted: '#8b8a9e',
  primary: '#fbbf24',
  primaryGlow: 'rgba(251,191,36,0.3)',
};

const lightTheme = {
  bg: '#fafaf7',
  surface: '#ffffff',
  border: 'rgba(0,0,0,0.08)',
  text: '#1a1a2e',
  textMuted: '#6b6b80',
  primary: '#d97706',
  primaryGlow: 'rgba(217,119,6,0.25)',
};

// ── Base styled components ──
const Wrap = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 2rem;
`;

const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme?.text || 'var(--color-text)'};
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #fbbf24;
  display: inline-block;
  margin-bottom: 1rem;
`;

const Prose = styled.p`
  font-size: 0.92rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 2rem;
  max-width: 640px;
  code {
    font-family: 'JetBrains Mono', monospace;
    color: #fbbf24;
    background: rgba(251,191,36,0.1);
    padding: 0.1em 0.4em;
    border-radius: 4px;
    font-size: 0.85em;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid rgba(255,255,255,0.07);
  margin: 2.5rem 0;
`;

// ── Card with props-based theming ──
const StyledCard = styled.div`
  background: ${({ theme }) => theme?.surface || 'rgba(255,255,255,0.04)'};
  border: 1px solid ${({ variant, theme }) => {
    const colors = { gold: '#fbbf24', cyan: '#22d3ee', rose: '#f43f5e', violet: '#8b5cf6' };
    return colors[variant] ? `${colors[variant]}44` : (theme?.border || 'rgba(255,255,255,0.08)');
  }};
  border-radius: 16px;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: ${slideIn} 0.4s ease both;
  animation-delay: ${({ delay }) => delay || 0}ms;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ variant }) => {
      const glows = { gold: '0 16px 48px rgba(251,191,36,0.2)', cyan: '0 16px 48px rgba(34,211,238,0.2)', rose: '0 16px 48px rgba(244,63,94,0.2)', violet: '0 16px 48px rgba(139,92,246,0.2)' };
      return glows[variant] || '0 16px 48px rgba(0,0,0,0.3)';
    }};
  }

  ${({ glowing }) => glowing && css`
    animation: ${glowPulse} 3s ease-in-out infinite;
  `}
`;

const CardIcon = styled.div`
  width: 42px; height: 42px;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem;
  margin-bottom: 1rem;
  background: ${({ variant }) => {
    const bg = { gold: 'rgba(251,191,36,0.15)', cyan: 'rgba(34,211,238,0.15)', rose: 'rgba(244,63,94,0.15)', violet: 'rgba(139,92,246,0.15)' };
    return bg[variant] || 'rgba(255,255,255,0.08)';
  }};
`;

const CardTitle = styled.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme?.text || 'var(--color-text)'};
  margin-bottom: 0.4rem;
`;

const CardBody = styled.p`
  font-size: 0.8rem;
  color: var(--color-text-muted);
  line-height: 1.6;
`;

// ── Button with variant + size props ──
const SCButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 2px solid transparent;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: all 0.2s ease;

  padding: ${({ size }) => size === 'sm' ? '0.35rem 1rem' : size === 'lg' ? '0.8rem 2rem' : '0.55rem 1.4rem'};
  font-size: ${({ size }) => size === 'sm' ? '0.75rem' : size === 'lg' ? '1rem' : '0.85rem'};

  ${({ variant }) => variant === 'filled' && css`
    background: #fbbf24;
    border-color: #fbbf24;
    color: #0d0d12;
    &:hover { background: transparent; color: #fbbf24; }
  `}

  ${({ variant }) => variant === 'outline' && css`
    background: transparent;
    border-color: #fbbf24;
    color: #fbbf24;
    &:hover { background: rgba(251,191,36,0.1); }
  `}

  ${({ variant }) => variant === 'ghost' && css`
    background: transparent;
    border-color: transparent;
    color: var(--color-text-muted);
    &:hover { color: var(--color-text); background: rgba(255,255,255,0.06); }
  `}

  ${({ variant }) => variant === 'danger' && css`
    background: rgba(244,63,94,0.15);
    border-color: rgba(244,63,94,0.4);
    color: #f43f5e;
    &:hover { background: #f43f5e; color: white; }
  `}

  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

// ── Shimmer skeleton loader ──
const SkeletonBase = styled.div`
  background: linear-gradient(90deg,
    rgba(255,255,255,0.05) 25%,
    rgba(255,255,255,0.12) 50%,
    rgba(255,255,255,0.05) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: ${({ round }) => round ? '999px' : '8px'};
  height: ${({ h }) => h || '16px'};
  width: ${({ w }) => w || '100%'};
`;

const SkeletonCard = styled.div`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

// ── Theme box ──
const ThemedBox = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.4s ease;

  h4 {
    font-family: 'Playfair Display', serif;
    color: ${({ theme }) => theme.text};
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
  p {
    color: ${({ theme }) => theme.textMuted};
    font-size: 0.82rem;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const ThemeAccent = styled.div`
  height: 4px;
  border-radius: 999px;
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 0 12px ${({ theme }) => theme.primaryGlow};
  margin-bottom: 1rem;
`;

// ── Grid layouts ──
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.25rem;
  margin-bottom: 2rem;
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;

// ── Main section ──
export default function StyledComponentsSection() {
  const [theme, setTheme] = useState('dark');
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <section>
      <SectionHero
        number="Section 04"
        title="Styled Components"
        subtitle="CSS-in-JS with tagged template literals. Write real CSS syntax directly inside JavaScript — with props, themes, keyframes, and dynamic interpolation."
        color="#fbbf24"
        tag="styled.div`css`"
      />

      <Wrap>
        <SectionTitle>What are Styled Components?</SectionTitle>
        <Prose>
          <code>styled-components</code> lets you write actual CSS in your JS files using tagged template literals.
          Each component gets a unique auto-generated class name. You get full CSS power (pseudo-classes, media queries, keyframes)
          plus JS superpowers — dynamic styles via props and global theming via <code>ThemeProvider</code>.
        </Prose>

        <CodeBlock
          title="Basic styled component with props"
          language="jsx"
          code={`import styled, { keyframes, css } from 'styled-components';

// 1. Basic styled element
const Card = styled.div\`
  background: rgba(255,255,255,0.04);
  border-radius: 16px;
  padding: 1.5rem;
  transition: transform 0.25s ease;
  &:hover { transform: translateY(-5px); } /* pseudo-class works! */
\`;

// 2. Props-based dynamic styles
const Button = styled.button\`
  padding: \${({ size }) => size === 'lg' ? '0.8rem 2rem' : '0.55rem 1.4rem'};
  background: \${({ outline }) => outline ? 'transparent' : '#fbbf24'};
  border: 2px solid #fbbf24;
  color: \${({ outline }) => outline ? '#fbbf24' : '#0d0d12'};
  border-radius: 999px;
  cursor: pointer;

  \${({ outline }) => outline && css\`
    &:hover { background: rgba(251,191,36,0.1); }
  \`}
\`;

// 3. Keyframes
const pulse = keyframes\`
  0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.3); }
  50%       { box-shadow: 0 0 60px rgba(251,191,36,0.7); }
\`;

const GlowCard = styled(Card)\`
  animation: \${pulse} 3s ease-in-out infinite;
\`;

// 4. ThemeProvider
const theme = { primary: '#fbbf24', bg: '#0d0d12' };
<ThemeProvider theme={theme}>
  <ThemedCard /> {/* accesses theme.primary via \${({theme}) => theme.primary} */}
</ThemeProvider>`}
        />

        <Divider />

        {/* ── Live Component Demos ── */}
        <SectionTitle>Live Demos</SectionTitle>

        <CardGrid>
          {[
            { variant: 'gold',   icon: '⚡', title: 'Gold Variant',   body: 'Dynamic border, shadow, and glow — all from a single variant prop.',  delay: 0 },
            { variant: 'cyan',   icon: '❄️', title: 'Cyan Variant',   body: 'Styled components extend naturally — override only what you need.',    delay: 100 },
            { variant: 'rose',   icon: '🌹', title: 'Rose Variant',   body: 'css helper enables conditional CSS blocks based on boolean props.',    delay: 200 },
            { variant: 'violet', icon: '🔮', title: 'Violet Variant', body: 'Nested selectors (&:hover, & > p) work just like Sass/SCSS.',         delay: 300 },
          ].map(({ variant, icon, title, body, delay }) => (
            <StyledCard key={variant} variant={variant} delay={delay}>
              <CardIcon variant={variant}>{icon}</CardIcon>
              <CardTitle>{title}</CardTitle>
              <CardBody>{body}</CardBody>
            </StyledCard>
          ))}
        </CardGrid>

        {/* ── Buttons ── */}
        <SectionTitle>Button Variants & Sizes</SectionTitle>
        <ButtonRow>
          <SCButton variant="filled">Filled</SCButton>
          <SCButton variant="outline">Outline</SCButton>
          <SCButton variant="ghost">Ghost</SCButton>
          <SCButton variant="danger">Danger</SCButton>
        </ButtonRow>
        <ButtonRow>
          <SCButton variant="filled" size="sm">Small</SCButton>
          <SCButton variant="filled">Default</SCButton>
          <SCButton variant="filled" size="lg">Large</SCButton>
          <SCButton variant="filled" disabled>Disabled</SCButton>
        </ButtonRow>

        <Divider />

        {/* ── ThemeProvider ── */}
        <SectionTitle>ThemeProvider Demo</SectionTitle>
        <Prose>Toggle between light and dark — all color values come from <code>ThemeProvider</code>, zero hardcoded colors in the component.</Prose>

        <ButtonRow style={{ marginBottom: '1.5rem' }}>
          <SCButton variant={theme === 'dark' ? 'filled' : 'outline'} size="sm" onClick={() => setTheme('dark')}>🌙 Dark</SCButton>
          <SCButton variant={theme === 'light' ? 'filled' : 'outline'} size="sm" onClick={() => setTheme('light')}>☀️ Light</SCButton>
        </ButtonRow>

        <ThemeProvider theme={currentTheme}>
          <TwoCol>
            <ThemedBox>
              <ThemeAccent />
              <h4>Themed Component</h4>
              <p>Surface, text, border, and accent all come from the active theme object — no hardcoded colors anywhere.</p>
              <SCButton variant="filled" size="sm">Themed Action</SCButton>
            </ThemedBox>
            <ThemedBox>
              <ThemeAccent />
              <h4>Same Component</h4>
              <p>Swapping ThemeProvider updates every child simultaneously. Perfect for dark/light mode or brand theming.</p>
              <SCButton variant="outline" size="sm">Secondary</SCButton>
            </ThemedBox>
          </TwoCol>
        </ThemeProvider>

        <Divider />

        {/* ── Skeleton Loaders ── */}
        <SectionTitle>Skeleton Loaders (keyframes)</SectionTitle>
        <Prose>The shimmer animation is defined with <code>keyframes`…`</code> and applied inside a styled component — fully self-contained.</Prose>

        <TwoCol>
          {[0, 1].map(i => (
            <SkeletonCard key={i}>
              <SkeletonBase h="40px" w="40px" round />
              <SkeletonBase h="18px" w="60%" />
              <SkeletonBase h="12px" />
              <SkeletonBase h="12px" w="80%" />
              <SkeletonBase h="12px" w="55%" />
              <SkeletonBase h="32px" w="40%" round />
            </SkeletonCard>
          ))}
        </TwoCol>

        <Divider />

        {/* ── Glowing Card Demo ── */}
        <SectionTitle>Animated Glow (keyframes prop)</SectionTitle>
        <StyledCard variant="gold" glowing>
          <CardIcon variant="gold">✨</CardIcon>
          <CardTitle>Glow Animation via CSS Prop</CardTitle>
          <CardBody>
            This card receives <code style={{ fontFamily: 'monospace', color: '#fbbf24', fontSize: '0.85em' }}>glowing</code> as a boolean prop —
            the <code style={{ fontFamily: 'monospace', color: '#fbbf24', fontSize: '0.85em' }}>css``</code> helper conditionally injects
            the <code style={{ fontFamily: 'monospace', color: '#fbbf24', fontSize: '0.85em' }}>glowPulse</code> keyframe animation.
          </CardBody>
        </StyledCard>
      </Wrap>
    </section>
  );
}
