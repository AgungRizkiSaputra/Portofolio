const fs = require('fs');

console.log('=== Updating css/style.css and js/style.js for morphing dark navbar ===');

// 1. UPDATE CSS/STYLE.CSS
let css = fs.readFileSync('css/style.css', 'utf8');

const targetNavbarCssStart = `/* ==========================================================================
   FLOATING OBSIDIAN WINE PILL DOCK (BURGUNDY LUXURY)`;
const targetNavbarCssEnd = `/* --------------------------------------------------------------------------
   Badges, Pills & Indicators`;

const startIdx = css.indexOf(targetNavbarCssStart);
const endIdx = css.indexOf(targetNavbarCssEnd);

if (startIdx === -1 || endIdx === -1) {
  console.error('ERROR: Could not find navbar block boundaries in css/style.css', { startIdx, endIdx });
  process.exit(1);
}

const newMorphingNavbarCss = `/* ==========================================================================
   FLOATING PURE DARK OBSIDIAN PILL DOCK WITH SCROLL-MORPH INTERACTION
   Pure dark noir glass, zero burgundy tint in navbar background
   Smoothly morphs into ARS logo on scroll, smoothly expands on hover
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
  background-color: rgba(9, 9, 12, 0.95);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.85);
  padding: 0 0.65rem 0 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1),
              padding 0.4s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

#navbar.scrolled {
  background-color: rgba(7, 7, 10, 0.98);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 20px 48px -10px rgba(0, 0, 0, 0.92);
}

/* --------------------------------------------------------------------------
   Scroll-Morph State: Collapses into compact ARS logo badge on scroll
   -------------------------------------------------------------------------- */
#navbar.is-collapsed {
  width: 3.5rem;
  height: 3.5rem;
  padding: 0;
  border-radius: 9999px;
  background-color: rgba(9, 9, 12, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.9);
  justify-content: center;
  cursor: pointer;
}

#navbar.is-collapsed .brand-mark {
  margin: 0;
  padding: 0;
  justify-content: center;
}

#navbar.is-collapsed .brand-emblem {
  width: 2.35rem;
  height: 2.35rem;
  background-color: #121216;
  border-color: #2a2a34;
}

#navbar.is-collapsed .brand-title-wrap,
#navbar.is-collapsed .nav-links-cluster,
#navbar.is-collapsed .nav-action-cluster,
#navbar.is-collapsed .archive-status-cluster {
  opacity: 0;
  pointer-events: none;
  max-width: 0;
  max-height: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
  position: absolute;
  visibility: hidden;
  display: none;
  transition: opacity 0.2s ease;
}

/* --------------------------------------------------------------------------
   Hover / Interaction Expansion: Expands back to full navbar when hovered
   -------------------------------------------------------------------------- */
#navbar.is-collapsed:hover,
#navbar.is-collapsed.is-hovered {
  width: min(94%, 1160px);
  height: 3.5rem;
  padding: 0 0.65rem 0 0.85rem;
  justify-content: space-between;
  border-radius: 9999px;
  background-color: rgba(8, 8, 11, 0.98);
  border-color: rgba(159, 18, 57, 0.55);
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.95);
  cursor: default;
}

#navbar.is-collapsed:hover .brand-mark,
#navbar.is-collapsed.is-hovered .brand-mark {
  justify-content: flex-start;
}

#navbar.is-collapsed:hover .brand-emblem,
#navbar.is-collapsed.is-hovered .brand-emblem {
  width: 2.15rem;
  height: 2.15rem;
  border: 1px solid #282832;
  background-color: #14141a;
}

#navbar.is-collapsed:hover .brand-title-wrap,
#navbar.is-collapsed:hover .nav-links-cluster,
#navbar.is-collapsed:hover .nav-action-cluster,
#navbar.is-collapsed:hover .archive-status-cluster,
#navbar.is-collapsed.is-hovered .brand-title-wrap,
#navbar.is-collapsed.is-hovered .nav-links-cluster,
#navbar.is-collapsed.is-hovered .nav-action-cluster,
#navbar.is-collapsed.is-hovered .archive-status-cluster {
  opacity: 1;
  pointer-events: auto;
  max-width: 100%;
  max-height: none;
  margin: 0;
  overflow: visible;
  position: static;
  visibility: visible;
  display: flex;
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0.08s;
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
  background-color: #14141a;
  border: 1px solid #282834;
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
  border: 2px solid #09090b;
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
  color: #8b8b9e;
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
  background-color: rgba(16, 16, 22, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.07);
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
  color: #a8a8b6;
  padding: 0.38rem 0.85rem;
  border-radius: 9999px;
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
}

.nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.06);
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
  background-color: rgba(16, 16, 22, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.07);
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
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  background-color: rgba(16, 16, 22, 0.92);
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
  color: #8b8b9e;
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
  background-color: #14141a;
  border: 1px solid #282834;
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
  background-color: #1e1e26;
}

/* Mobile Drawer — Obsidian Luxury */
#mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(85vw, 360px);
  height: 100dvh;
  z-index: 99999;
  background-color: #09090c;
  border-left: 1px solid #22222a;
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

css = css.slice(0, startIdx) + newMorphingNavbarCss + css.slice(endIdx);
fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Successfully updated css/style.css with pure dark morphing navbar');


// 2. UPDATE JS/STYLE.JS
let js = fs.readFileSync('js/style.js', 'utf8');

const targetScrollBlockOld = `  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };`;

const targetScrollBlockNew = `  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
      navbar.classList.add("is-collapsed");
    } else {
      navbar.classList.remove("scrolled");
      navbar.classList.remove("is-collapsed");
      navbar.classList.remove("is-hovered");
    }
  };

  // Hover and interaction listeners for scroll-morph navbar
  if (navbar) {
    navbar.addEventListener("mouseenter", () => {
      if (navbar.classList.contains("is-collapsed")) {
        navbar.classList.add("is-hovered");
      }
    });

    navbar.addEventListener("mouseleave", () => {
      navbar.classList.remove("is-hovered");
    });

    navbar.addEventListener("click", (e) => {
      if (navbar.classList.contains("is-collapsed") && !navbar.classList.contains("is-hovered")) {
        const isEmblem = e.target.closest(".brand-mark") || e.target.closest(".brand-emblem");
        if (isEmblem) {
          e.preventDefault();
          navbar.classList.add("is-hovered");
        }
      }
    });
  }`;

if (js.includes(targetScrollBlockOld)) {
  js = js.replace(targetScrollBlockOld, targetScrollBlockNew);
  console.log('Updated handleNavbarScroll in js/style.js');
} else {
  console.error('ERROR: Could not find targetScrollBlockOld in js/style.js');
  process.exit(1);
}

fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Successfully written updated js/style.js');
