const fs = require('fs');

console.log('=== STEP 1: Updating css/style.css ===');
let css = fs.readFileSync('css/style.css', 'utf8');

// 1. Root variables update
const oldRootVars = `  --bg-primary: #08080a;
  --bg-secondary: #0d0d11;
  --bg-card: #121216;
  --border-subtle: #22222a;
  --border-accent: #2563eb;
  --accent: #2563eb;
  --accent-hover: #1d4ed8;
  --accent-cobalt: #2563eb;
  --accent-border: #2563eb;`;

const newRootVars = `  --bg-primary: #090608;
  --bg-secondary: #0d080b;
  --bg-card: #130a10;
  --border-subtle: #24111b;
  --border-accent: #9f1239;
  --accent: #9f1239;
  --accent-hover: #be123c;
  --accent-deep: #881337;
  --accent-border: #9f1239;
  --accent-subtle: #4c0519;
  --accent-glow: rgba(159, 18, 57, 0.45);`;

if (css.includes(oldRootVars)) {
  css = css.replace(oldRootVars, newRootVars);
  console.log('Updated root CSS variables to Burgundy palette');
} else {
  console.warn('Warning: oldRootVars not matched exactly, replacing line by line');
  css = css.replace(/--accent: #2563eb;/g, '--accent: #9f1239;');
  css = css.replace(/--accent-hover: #1d4ed8;/g, '--accent-hover: #be123c;');
  css = css.replace(/--accent-cobalt: #2563eb;/g, '--accent-cobalt: #9f1239;');
  css = css.replace(/--accent-border: #2563eb;/g, '--accent-border: #9f1239;');
}

// 2. Replace the navbar section with the Haute Architectural Full-Width Minimalist Header
const oldNavbarCssStart = `/* --------------------------------------------------------------------------
   Navigation Bar (Ultra-Luxury Obsidian Floating Dock)`;
const oldNavbarCssEnd = `/* --------------------------------------------------------------------------
   Badges, Pills & Indicators`;

const startIdx = css.indexOf(oldNavbarCssStart);
const endIdx = css.indexOf(oldNavbarCssEnd);

if (startIdx === -1 || endIdx === -1) {
  console.error('ERROR: Could not find navbar CSS block boundaries in css/style.css', { startIdx, endIdx });
  process.exit(1);
}

const newArchitecturalNavbarCss = `/* ==========================================================================
   HAUTE ARCHITECTURAL FULL-WIDTH MINIMALIST HEADER
   A bespoke, edge-to-edge spatial studio header with burgundy accents
   Pure architectural luxury — zero pill docks, zero gradients
   ========================================================================== */
#navbar,
.studio-architectural-header,
.studio-luxury-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 4.75rem; /* 76px */
  z-index: 9999;
  background-color: rgba(9, 6, 8, 0.88);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(74, 24, 41, 0.45);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  #navbar,
  .studio-architectural-header,
  .studio-luxury-navbar {
    padding: 0 2.5rem;
  }
}

@media (min-width: 1024px) {
  #navbar,
  .studio-architectural-header,
  .studio-luxury-navbar {
    padding: 0 3.5rem;
  }
}

#navbar.scrolled,
.studio-architectural-header.scrolled,
.studio-luxury-navbar.scrolled {
  background-color: rgba(7, 4, 6, 0.96);
  border-bottom-color: rgba(159, 18, 57, 0.55);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.85);
}

/* Brand Identity */
.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
  color: #ffffff;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}

.brand-mark:hover {
  transform: translateY(-1px);
}

.brand-emblem {
  position: relative;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 2px;
  background-color: #160a11;
  border: 1px solid #4a1829;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 0.75rem;
  letter-spacing: -0.02em;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.05);
  transition: all 0.25s ease;
  flex-shrink: 0;
}

.brand-mark:hover .brand-emblem {
  border-color: #9f1239;
  background-color: #881337;
  color: #ffffff;
}

.brand-title-wrap {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 0.95rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #ffffff;
  line-height: 1.15;
  transition: color 0.2s ease;
}

.brand-mark:hover .brand-name {
  color: #fda4af;
}

.brand-subtitle {
  font-size: 0.62rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #8b7d85;
  line-height: 1;
  margin-top: 2px;
}

@media (max-width: 640px) {
  .brand-subtitle {
    display: none;
  }
}

/* Spatial Editorial Navigation (Center) */
.nav-links-cluster {
  display: flex;
  align-items: center;
  gap: 2.25rem;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9c8e96;
  padding: 0.4rem 0;
  transition: color 0.25s ease;
  text-decoration: none;
  white-space: nowrap;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0%;
  height: 2px;
  background-color: #9f1239;
  transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link.is-active {
  color: #ffffff !important;
  font-weight: 700;
}

.nav-link.is-active::after {
  width: 100%;
  background-color: #9f1239;
  box-shadow: 0 0 10px rgba(159, 18, 57, 0.7);
}

.archive-count-badge {
  margin-left: 0.35rem;
  padding: 0.1rem 0.35rem;
  font-size: 0.62rem;
  font-weight: 700;
  border-radius: 2px;
  background-color: #240c16;
  border: 1px solid #4a1829;
  color: #fda4af;
  transition: all 0.2s ease;
}

.nav-link:hover .archive-count-badge {
  background-color: #881337;
  color: #ffffff;
  border-color: #9f1239;
}

/* Archive Status in all-projects.html */
.archive-status-cluster {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.35rem 0.9rem;
  border: 1px solid #3b1523;
  background-color: #140a10;
  border-radius: 2px;
}

.archive-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #9f1239;
  box-shadow: 0 0 8px #9f1239;
  display: inline-block;
  animation: pulse-burgundy 2s infinite ease-in-out;
}

@keyframes pulse-burgundy {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

/* Action Cluster (Right) */
.nav-action-cluster {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-shrink: 0;
}

/* Bilingual Language Switcher */
.language-switch,
.language-switch-studio {
  display: inline-flex;
  align-items: center;
  border: 1px solid #3b1523;
  border-radius: 2px;
  background-color: #140a10;
  padding: 0.15rem 0.25rem;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  line-height: 1;
}

.language-switch button,
.language-switch .lang-btn,
.language-switch-studio button,
.language-switch-studio .lang-btn {
  min-width: 1.85rem;
  padding: 0.32rem 0.5rem;
  border: none;
  border-radius: 2px;
  background-color: transparent;
  color: #8b7d85;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.language-switch button:hover,
.language-switch .lang-btn:hover,
.language-switch-studio button:hover,
.language-switch-studio .lang-btn:hover {
  color: #ffffff;
}

.language-switch button.active,
.language-switch button[aria-pressed="true"],
.language-switch .lang-btn.active,
.language-switch .lang-btn[aria-pressed="true"],
.language-switch-studio button.active,
.language-switch-studio button[aria-pressed="true"],
.language-switch-studio .lang-btn.active,
.language-switch-studio .lang-btn[aria-pressed="true"] {
  background-color: #881337;
  color: #ffffff;
  box-shadow: 0 0 10px rgba(159, 18, 57, 0.5);
}

/* Luxury Burgundy Contact CTA Button */
.nav-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.25rem;
  border-radius: 2px;
  background-color: #881337;
  border: 1px solid #9f1239;
  color: #ffffff !important;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 2px 10px rgba(136, 19, 55, 0.3);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.nav-cta-btn:hover {
  background-color: #9f1239;
  border-color: #be123c;
  box-shadow: 0 4px 20px rgba(159, 18, 57, 0.55);
  transform: translateY(-1px);
}

.nav-cta-btn .cta-arrow {
  transition: transform 0.25s ease;
}

.nav-cta-btn:hover .cta-arrow {
  transform: translateX(3px);
}

/* Mobile Menu Trigger */
.mobile-menu-trigger {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 2px;
  background-color: #140a10;
  border: 1px solid #3b1523;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mobile-menu-trigger:hover {
  border-color: #9f1239;
  color: #fda4af;
  background-color: #1c0e17;
}

/* Mobile Drawer — Obsidian Wine Luxury */
#mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(85vw, 360px);
  height: 100dvh;
  z-index: 99999;
  background-color: #0c080b;
  border-left: 1px solid #2e121e;
  padding: 2.5rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.7);
  transform: translateX(105%);
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.35s var(--transition-smooth), visibility 0.35s ease;
}

#mobile-menu.mobile-menu-open {
  transform: translateX(0);
  visibility: visible;
  pointer-events: auto;
}

#mobile-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99990;
  background-color: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

#mobile-backdrop.open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

@media (min-width: 1024px) {
  #mobile-menu,
  #mobile-backdrop {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
    opacity: 0 !important;
  }
}

`;

css = css.slice(0, startIdx) + newArchitecturalNavbarCss + css.slice(endIdx);
console.log('Replaced navbar CSS with Haute Architectural Header');

// 3. Replace all remaining blue hexes with Burgundy palette in css/style.css
css = css.replace(/#2563eb/g, '#9f1239');
css = css.replace(/#1d4ed8/g, '#be123c');
css = css.replace(/#38bdf8/g, '#fda4af');
css = css.replace(/#60a5fa/g, '#fda4af');
css = css.replace(/#93c5fd/g, '#fecdd3');
css = css.replace(/#00f0ff/g, '#fda4af');
css = css.replace(/rgba\(37,\s*99,\s*235/g, 'rgba(159, 18, 57');
css = css.replace(/rgba\(56,\s*189,\s*248/g, 'rgba(253, 164, 175');
css = css.replace(/rgba\(0,\s*240,\s*255/g, 'rgba(159, 18, 57');

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Successfully written updated css/style.css');
