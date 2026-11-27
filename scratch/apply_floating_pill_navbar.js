const fs = require('fs');

console.log('=== Step 2: Restoring Floating Capsule Pill Dock with Burgundy Theme ===');

// 1. UPDATE CSS/STYLE.CSS
let css = fs.readFileSync('css/style.css', 'utf8');

const targetNavbarCssStart = `/* ==========================================================================
   HAUTE ARCHITECTURAL FULL-WIDTH MINIMALIST HEADER`;
const targetNavbarCssEnd = `/* --------------------------------------------------------------------------
   Badges, Pills & Indicators`;

const startIdx = css.indexOf(targetNavbarCssStart);
const endIdx = css.indexOf(targetNavbarCssEnd);

if (startIdx === -1 || endIdx === -1) {
  console.error('ERROR: Could not find navbar block boundaries in css/style.css', { startIdx, endIdx });
  process.exit(1);
}

const newFloatingCapsuleCss = `/* ==========================================================================
   FLOATING OBSIDIAN WINE PILL DOCK (ZERO GRADIENTS)
   High-end dark architectural capsule dock with Burgundy accents
   ========================================================================== */
#navbar,
.studio-luxury-navbar,
.studio-architectural-header {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(94%, 1160px);
  height: 3.5rem;
  z-index: 9999;
  background-color: rgba(10, 6, 9, 0.94);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(74, 24, 41, 0.5);
  border-radius: 9999px;
  box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.85);
  padding: 0 0.65rem 0 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

#navbar.scrolled,
.studio-luxury-navbar.scrolled,
.studio-architectural-header.scrolled {
  background-color: rgba(7, 4, 6, 0.98);
  border-color: rgba(159, 18, 57, 0.6);
  box-shadow: 0 20px 48px -10px rgba(0, 0, 0, 0.92), 0 0 20px rgba(159, 18, 57, 0.15);
}

/* Brand Identity */
.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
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
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 50%;
  background-color: #160a11;
  border: 1px solid #4a1829;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 0.72rem;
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

.brand-status-dot {
  position: absolute;
  top: -1px;
  right: -1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #9f1239;
  border: 2px solid #0a0609;
  box-shadow: 0 0 8px #9f1239;
  animation: pulse-burgundy 2s infinite ease-in-out;
}

@keyframes pulse-burgundy {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

.brand-title-wrap {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 0.88rem;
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
  font-size: 0.58rem;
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

/* Nav Links Cluster (Center Island Dock) */
.nav-links-cluster {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  background-color: rgba(20, 9, 15, 0.9);
  border: 1px solid rgba(74, 24, 41, 0.45);
  padding: 0.25rem 0.35rem;
  border-radius: 9999px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #a89ba4;
  padding: 0.38rem 0.85rem;
  border-radius: 9999px;
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
}

.nav-link:hover {
  color: #ffffff;
  background-color: rgba(159, 18, 57, 0.18);
}

.nav-link.is-active {
  color: #ffffff !important;
  background-color: #881337;
  box-shadow: 0 0 16px rgba(159, 18, 57, 0.5);
  font-weight: 700;
}

.archive-count-badge {
  margin-left: 0.35rem;
  padding: 0.1rem 0.38rem;
  font-size: 0.6rem;
  font-weight: 700;
  border-radius: 9999px;
  background-color: #240c16;
  border: 1px solid #4a1829;
  color: #fda4af;
  transition: all 0.2s ease;
}

.nav-link:hover .archive-count-badge {
  background-color: #9f1239;
  color: #ffffff;
  border-color: #be123c;
}

/* Archive Status in all-projects.html */
.archive-status-cluster {
  background-color: rgba(20, 9, 15, 0.9);
  border: 1px solid rgba(74, 24, 41, 0.45);
  padding: 0.35rem 1rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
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

/* Action Cluster (Right) */
.nav-action-cluster {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
}

/* Bilingual Language Switcher */
.language-switch,
.language-switch-studio {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  padding: 0.18rem;
  border: 1px solid rgba(74, 24, 41, 0.45);
  border-radius: 9999px;
  background-color: rgba(20, 9, 15, 0.9);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  line-height: 1;
}

.language-switch button,
.language-switch .lang-btn,
.language-switch-studio button,
.language-switch-studio .lang-btn {
  min-width: 1.85rem;
  padding: 0.32rem 0.55rem;
  border: none;
  border-radius: 9999px;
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
  box-shadow: 0 0 10px rgba(159, 18, 57, 0.45);
}

/* Luxury Burgundy Contact CTA Button */
.nav-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 1.15rem;
  border-radius: 9999px;
  background-color: #881337;
  border: 1px solid #9f1239;
  color: #ffffff !important;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 2px 10px rgba(136, 19, 55, 0.35);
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
  transform: translate(2px, -2px);
}

/* Mobile Menu Trigger */
.mobile-menu-trigger {
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 50%;
  background-color: #160a11;
  border: 1px solid #4a1829;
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
  background-color: #240c16;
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

css = css.slice(0, startIdx) + newFloatingCapsuleCss + css.slice(endIdx);
fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Successfully updated css/style.css with Floating Capsule Pill Dock');


// 2. UPDATE MAIN.HTML NAVBAR
let mainHtml = fs.readFileSync('main.html', 'utf8');

const mainNavStart = '  <header id="navbar"';
const mainNavEnd = '  </header>';

const mainStartIdx = mainHtml.indexOf(mainNavStart);
const mainEndIdx = mainHtml.indexOf(mainNavEnd, mainStartIdx);

if (mainStartIdx === -1 || mainEndIdx === -1) {
  console.error('ERROR: Could not find header in main.html');
  process.exit(1);
}

const newMainNavbarHtml = `  <header id="navbar" class="studio-luxury-navbar" aria-label="Primary Navigation">
    <!-- Brand Identity Monogram & Status -->
    <a href="#home" class="brand-mark group" aria-label="Agung Rizki Saputra Home">
      <span class="brand-emblem">
        <span>ARS</span>
        <span class="brand-status-dot" title="Available for opportunities"></span>
      </span>
      <div class="brand-title-wrap">
        <span class="brand-name font-['Space_Grotesk']">AGUNG RIZKI SAPUTRA</span>
        <span class="brand-subtitle font-mono">Software Engineer</span>
      </div>
    </a>

    <!-- Minimalist Architectural Nav Links Cluster (Desktop) -->
    <nav class="nav-links-cluster hidden md:flex" aria-label="Desktop Navigation">
      <a href="#work" class="nav-link">Works</a>
      <a href="#about" class="nav-link">Profile</a>
      <a href="#skills" class="nav-link">Capabilities</a>
      <a href="#experience" class="nav-link">Experience</a>
      <a href="all-projects.html" class="nav-link group/archive flex items-center">
        <span>Archive</span>
        <span class="archive-count-badge">16</span>
      </a>
    </nav>

    <!-- Controls & Action Cluster -->
    <div class="nav-action-cluster">
      <!-- High-End Bilingual Toggle -->
      <div class="language-switch" role="group" aria-label="Language selection">
        <button type="button" data-language-toggle="en" class="lang-btn active" aria-pressed="true">EN</button>
        <button type="button" data-language-toggle="id" class="lang-btn" aria-pressed="false">ID</button>
      </div>

      <!-- Direct Luxury Burgundy CTA Button -->
      <a href="#contact" class="nav-cta-btn hidden sm:inline-flex" data-magnetic>
        <span>Initiate Contact</span>
        <i class="fas fa-arrow-right text-[10px] cta-arrow"></i>
      </a>

      <!-- Mobile Menu Trigger -->
      <button id="menu-toggle" class="mobile-menu-trigger md:hidden" aria-label="Open Navigation Menu">
        <i class="fas fa-bars text-xs"></i>
      </button>
    </div>
  </header>`;

mainHtml = mainHtml.slice(0, mainStartIdx) + newMainNavbarHtml + mainHtml.slice(mainEndIdx + mainNavEnd.length);
fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('Successfully updated main.html with Floating Capsule Pill Dock');


// 3. UPDATE ALL-PROJECTS.HTML NAVBAR
let allProjectsHtml = fs.readFileSync('all-projects.html', 'utf8');

const allNavStart = '  <header id="navbar"';
const allNavEnd = '  </header>';

const allStartIdx = allProjectsHtml.indexOf(allNavStart);
const allEndIdx = allProjectsHtml.indexOf(allNavEnd, allStartIdx);

if (allStartIdx === -1 || allEndIdx === -1) {
  console.error('ERROR: Could not find header in all-projects.html');
  process.exit(1);
}

const newAllProjectsNavbarHtml = `  <header id="navbar" class="studio-luxury-navbar" aria-label="Archive Navigation">
    <!-- Back to Main Portfolio -->
    <a href="main.html" class="brand-mark group" aria-label="Back to Main Portfolio">
      <span class="brand-emblem group-hover:border-[#9f1239] transition-colors">
        <i class="fas fa-arrow-left text-[11px] group-hover:text-[#fda4af] transition-colors"></i>
      </span>
      <div class="brand-title-wrap">
        <span class="brand-name font-['Space_Grotesk'] group-hover:text-[#fda4af] transition-colors">MAIN PORTFOLIO</span>
        <span class="brand-subtitle font-mono">Agung Rizki Saputra</span>
      </div>
    </a>

    <!-- Center Catalogue Status Badge -->
    <div class="archive-status-cluster hidden md:flex items-center gap-2">
      <span class="archive-live-dot"></span>
      <span class="font-mono text-xs uppercase tracking-wider text-white font-semibold">Works Archive</span>
      <span class="text-[#4a1829]">&bull;</span>
      <span class="font-mono text-xs text-[#fda4af] font-bold">16 Projects</span>
    </div>

    <!-- Controls & Action Cluster -->
    <div class="nav-action-cluster">
      <!-- High-End Bilingual Toggle -->
      <div class="language-switch" role="group" aria-label="Language selection">
        <button type="button" data-language-toggle="en" class="lang-btn active" aria-pressed="true">EN</button>
        <button type="button" data-language-toggle="id" class="lang-btn" aria-pressed="false">ID</button>
      </div>

      <!-- Contact CTA Button -->
      <a href="main.html#contact" class="nav-cta-btn hidden sm:inline-flex">
        <span>Contact</span>
        <i class="fas fa-arrow-right text-[10px] cta-arrow"></i>
      </a>
    </div>
  </header>`;

allProjectsHtml = allProjectsHtml.slice(0, allStartIdx) + newAllProjectsNavbarHtml + allProjectsHtml.slice(allEndIdx + allNavEnd.length);
fs.writeFileSync('all-projects.html', allProjectsHtml, 'utf8');
console.log('Successfully updated all-projects.html with Floating Capsule Pill Dock');
