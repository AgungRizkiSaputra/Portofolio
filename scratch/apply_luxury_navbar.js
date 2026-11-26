const fs = require('fs');

// 1. UPDATE CSS/STYLE.CSS
console.log('--- Updating css/style.css ---');
let css = fs.readFileSync('css/style.css', 'utf8');

const targetCssBlockOld = `/* --------------------------------------------------------------------------
   Navigation Bar (Futuristic Glassmorphic Floating Capsule)
   Sleek, aerodynamic, permanent, and always visible on scroll
   -------------------------------------------------------------------------- */
#navbar {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(94%, 960px);
  z-index: 9999;
  background: rgba(10, 15, 29, 0.78);
  backdrop-filter: blur(28px) saturate(200%);
  -webkit-backdrop-filter: blur(28px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 9999px;
  box-shadow: 0 15px 45px -10px rgba(0, 0, 0, 0.7), 0 0 25px rgba(56, 189, 248, 0.12);
  padding: 0.45rem 0.65rem 0.45rem 1.15rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.3s var(--transition-smooth);
}

#navbar.scrolled {
  background: rgba(8, 12, 24, 0.94);
  border-color: rgba(56, 189, 248, 0.4);
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.85), 0 0 35px rgba(0, 240, 255, 0.25);
  padding-top: 0.38rem;
  padding-bottom: 0.38rem;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--text-primary);
  transition: transform 0.25s var(--transition-smooth);
}

.brand-mark:hover {
  transform: translateY(-1px);
}

.brand-emblem {
  position: relative;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: #181820;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.7rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.brand-status-dot {
  position: absolute;
  top: -1px;
  right: -1px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #10b981;
  border: 1.5px solid #060913;
  box-shadow: 0 0 8px #10b981;
}

.nav-links-cluster {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 0.25rem 0.35rem;
  border-radius: 9999px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-secondary);
  padding: 0.4rem 0.95rem;
  border-radius: 9999px;
  transition: all 0.25s var(--transition-smooth);
  text-decoration: none;
}

.nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.08);
}

.nav-link.is-active {
  color: #060913 !important;
  background: #ffffff;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
}

.nav-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 1.15rem;
  border-radius: 9999px;
  background: #2563eb;
  color: #060913 !important;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: none;
  transition: all 0.25s var(--transition-smooth);
}

.nav-cta-btn:hover {
  box-shadow: 0 6px 24px rgba(0, 240, 255, 0.55);
  transform: translateY(-1px) scale(1.02);
}

.language-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  padding: 0.2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.85);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  line-height: 1;
}

.language-switch button {
  min-width: 2rem;
  padding: 0.4rem 0.48rem;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.language-switch button:hover {
  color: #ffffff;
  transform: translateY(-1px);
}

.language-switch button[aria-pressed="true"] {
  background: rgba(255, 255, 255, 0.15);
  color: #00f0ff;
  font-weight: 700;
}

/* Mobile Drawer — strictly isolated & hidden on desktop */
#mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(85vw, 360px);
  height: 100dvh;
  z-index: 99999;
  background-color: #ffffff;
  border-left: 1px solid var(--border-subtle);
  padding: 5.5rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.12);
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
  background-color: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

#mobile-backdrop.open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}`;

const newLuxuryCssBlock = `/* --------------------------------------------------------------------------
   Navigation Bar (Ultra-Luxury Obsidian Floating Dock - Zero Gradients)
   Architectural floating island capsule with refined micro-interactions
   -------------------------------------------------------------------------- */
#navbar,
.studio-luxury-navbar {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(94%, 1160px);
  height: 3.5rem;
  z-index: 9999;
  background-color: rgba(12, 12, 18, 0.88);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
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
.studio-luxury-navbar.scrolled {
  background-color: rgba(8, 8, 12, 0.96);
  border-color: rgba(37, 99, 235, 0.4);
  box-shadow: 0 20px 48px -10px rgba(0, 0, 0, 0.92), 0 0 24px rgba(37, 99, 235, 0.15);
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
  background-color: #151520;
  border: 1px solid #28283c;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: -0.02em;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.08);
  transition: all 0.25s ease;
  flex-shrink: 0;
}

.brand-mark:hover .brand-emblem {
  border-color: #2563eb;
  background-color: #181826;
  color: #60a5fa;
}

.brand-status-dot {
  position: absolute;
  top: -1px;
  right: -1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #10b981;
  border: 2px solid #0c0c12;
  box-shadow: 0 0 8px #10b981;
  animation: pulse-emerald 2s infinite ease-in-out;
}

@keyframes pulse-emerald {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.15); }
}

.brand-title-wrap {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #ffffff;
  line-height: 1.1;
  transition: color 0.2s ease;
}

.brand-mark:hover .brand-name {
  color: #60a5fa;
}

.brand-subtitle {
  font-size: 0.58rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #71717a;
  line-height: 1;
  margin-top: 2px;
}

@media (max-width: 640px) {
  .brand-subtitle {
    display: none;
  }
}

/* Nav Links Cluster (Center Island) */
.nav-links-cluster {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  background-color: rgba(19, 19, 28, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.07);
  padding: 0.25rem 0.3rem;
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
  color: #94a3b8;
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
  background-color: #2563eb;
  box-shadow: 0 0 16px rgba(37, 99, 235, 0.45);
  font-weight: 700;
}

.archive-count-badge {
  margin-left: 0.35rem;
  padding: 0.1rem 0.38rem;
  font-size: 0.6rem;
  font-weight: 700;
  border-radius: 9999px;
  background-color: rgba(37, 99, 235, 0.2);
  border: 1px solid rgba(37, 99, 235, 0.4);
  color: #93c5fd;
  transition: all 0.2s ease;
}

.nav-link:hover .archive-count-badge {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

/* Archive Status in all-projects.html */
.archive-status-cluster {
  background-color: rgba(19, 19, 28, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.07);
  padding: 0.38rem 1rem;
  border-radius: 9999px;
}

.archive-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #10b981;
  box-shadow: 0 0 8px #10b981;
  display: inline-block;
  animation: pulse-emerald 2s infinite ease-in-out;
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
  background-color: rgba(19, 19, 28, 0.85);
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
  color: #94a3b8;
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
  background-color: #2563eb;
  color: #ffffff;
  box-shadow: 0 0 12px rgba(37, 99, 235, 0.35);
}

/* Luxury CTA Button */
.nav-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 1.05rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #09090c !important;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(255, 255, 255, 0.12);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.nav-cta-btn:hover {
  background-color: #2563eb;
  color: #ffffff !important;
  box-shadow: 0 6px 22px rgba(37, 99, 235, 0.5);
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
  background-color: #151520;
  border: 1px solid #28283c;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mobile-menu-trigger:hover {
  border-color: #2563eb;
  color: #60a5fa;
  background-color: #191928;
}

/* Mobile Drawer — strictly isolated & hidden on desktop */
#mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(85vw, 360px);
  height: 100dvh;
  z-index: 99999;
  background-color: #0c0c12;
  border-left: 1px solid #22222e;
  padding: 2.5rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.6);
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
  background-color: rgba(0, 0, 0, 0.75);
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
}`;

if (!css.includes(targetCssBlockOld)) {
  console.error('ERROR: targetCssBlockOld not found in css/style.css!');
  process.exit(1);
}

css = css.replace(targetCssBlockOld, newLuxuryCssBlock);

// Also remove redundant .language-switch-studio at the end of css/style.css
const oldTrailingLangStudio = `/* ==========================================================================
   LANGUAGE SWITCHER STUDIO COMPONENT
   ========================================================================== */
.language-switch-studio {
  display: inline-flex;
  align-items: center;
  background-color: #121216;
  border: 1px solid #22222a;
  border-radius: 2px;
  padding: 2px 4px;
}

.lang-btn {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  color: #71717a;
  background: transparent;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-btn:hover {
  color: #ffffff;
}

.lang-btn.active {
  color: #ffffff;
  background-color: #2563eb;
}`;

if (css.includes(oldTrailingLangStudio)) {
  css = css.replace(oldTrailingLangStudio, `/* Language switcher component unified in main navbar rules */`);
  console.log('Cleaned up trailing language-switch-studio in css/style.css');
}

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Successfully updated css/style.css');


// 2. UPDATE MAIN.HTML
console.log('--- Updating main.html ---');
let html = fs.readFileSync('main.html', 'utf8');

const oldMainHeader = `  <!-- ====================================================================
       1. Top Architectural Studio Header
       ==================================================================== -->
  <header id="navbar" class="studio-navbar">
    <div class="max-w-[1440px] mx-auto px-6 lg:px-12 w-full flex items-center justify-between h-20">

      <!-- Brand Identity Monogram -->
      <a href="#home" class="brand-monument group flex items-center gap-3 text-decoration-none">
        <span
          class="w-8 h-8 bg-white text-black font-mono font-bold text-xs flex items-center justify-center rounded-sm">
          ARS
        </span>
        <span
          class="font-['Space_Grotesk'] font-bold text-base tracking-tight text-white group-hover:text-[#2563eb] transition-colors">
          AGUNG RIZKI SAPUTRA
        </span>
      </a>

      <!-- Minimalist Navigation Links -->
      <nav class="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-[#a1a1aa]"
        aria-label="Desktop Navigation">
        <a href="#work" class="nav-item hover:text-white transition-colors">Works</a>
        <a href="#about" class="nav-item hover:text-white transition-colors">Profile</a>
        <a href="#skills" class="nav-item hover:text-white transition-colors">Capabilities</a>
        <a href="#experience" class="nav-item hover:text-white transition-colors">Experience</a>
        <a href="all-projects.html" class="nav-item text-white hover:text-[#2563eb] transition-colors font-semibold">
          Archive (16)
        </a>
      </nav>

      <!-- Action Items & Language -->
      <div class="flex items-center gap-4">
        <!-- Bilingual Switcher -->
        <div class="language-switch-studio font-mono text-xs" role="group" aria-label="Language selection">
          <button type="button" data-language-toggle="en" class="lang-btn active" aria-pressed="true">EN</button>
          <span class="text-[#404048]">/</span>
          <button type="button" data-language-toggle="id" class="lang-btn" aria-pressed="false">ID</button>
        </div>

        <!-- Direct CTA Button (Solid Noir) -->
        <a href="#contact"
          class="hidden sm:inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-mono text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-all duration-200"
          data-magnetic>
          <span>Initiate Contact</span>
          <i class="fas fa-arrow-right text-[10px]"></i>
        </a>

        <!-- Mobile Menu Trigger -->
        <button id="menu-toggle" class="md:hidden p-2 text-white hover:text-[#2563eb] transition-colors"
          aria-label="Open Menu">
          <i class="fas fa-bars text-lg"></i>
        </button>
      </div>

    </div>
  </header>`;

const newMainHeader = `  <!-- ====================================================================
       1. Top Architectural Studio Header (Ultra-Luxury Floating Dock)
       ==================================================================== -->
  <header id="navbar" class="studio-luxury-navbar" aria-label="Primary Navigation">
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
      <a href="all-projects.html" class="nav-link nav-link-archive">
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

      <!-- Direct Luxury CTA Button -->
      <a href="#contact" class="nav-cta-btn hidden sm:inline-flex" data-magnetic>
        <span>Initiate Contact</span>
        <i class="fas fa-arrow-up-right text-[10px] cta-arrow"></i>
      </a>

      <!-- Mobile Menu Trigger -->
      <button id="menu-toggle" class="mobile-menu-trigger md:hidden" aria-label="Open Navigation Menu">
        <i class="fas fa-bars text-xs"></i>
      </button>
    </div>
  </header>`;

if (!html.includes(oldMainHeader)) {
  console.error('ERROR: oldMainHeader not found in main.html!');
  process.exit(1);
}

html = html.replace(oldMainHeader, newMainHeader);

// Also polish the mobile drawer in main.html
const oldMobileDrawer = `  <!-- Mobile Drawer Backdrop & Panel -->
  <div id="mobile-backdrop" class="fixed inset-0 bg-black/80 z-[9998] hidden backdrop-blur-sm"></div>
  <aside id="mobile-menu"
    class="fixed top-0 right-0 w-80 max-w-full h-full bg-[#0d0d11] border-l border-[#22222a] z-[9999] p-8 flex flex-col justify-between transform translate-x-full transition-transform duration-300">
    <div>
      <div class="flex items-center justify-between pb-6 border-b border-[#22222a] mb-8">
        <span class="font-['Space_Grotesk'] font-bold text-white text-base">ARS &bull; 2026</span>
        <button id="close-menu" class="text-[#a1a1aa] hover:text-white transition-colors" aria-label="Close menu">
          <i class="fas fa-xmark text-lg"></i>
        </button>
      </div>
      <nav class="flex flex-col gap-5 font-mono text-sm uppercase tracking-wider">
        <a href="#home" class="text-[#a1a1aa] hover:text-white">Home</a>
        <a href="#work" class="text-[#a1a1aa] hover:text-white">Works</a>
        <a href="#about" class="text-[#a1a1aa] hover:text-white">Profile</a>
        <a href="#skills" class="text-[#a1a1aa] hover:text-white">Capabilities</a>
        <a href="#experience" class="text-[#a1a1aa] hover:text-white">Experience</a>
        <a href="#contact" class="text-[#a1a1aa] hover:text-white">Contact</a>
        <a href="all-projects.html" class="text-[#2563eb] font-bold pt-4 border-t border-[#22222a]">
          &rarr; All 16 Projects Archive
        </a>
      </nav>
    </div>
    <div class="font-mono text-xs text-[#71717a] pt-6 border-t border-[#22222a]">
      <p class="text-white mb-1">agungriskisaputra64@gmail.com</p>
      <p>&copy; 2026 Agung Rizki Saputra</p>
    </div>
  </aside>`;

const newMobileDrawer = `  <!-- Mobile Drawer Backdrop & Panel -->
  <div id="mobile-backdrop" class="fixed inset-0 bg-black/80 z-[9998] hidden backdrop-blur-sm"></div>
  <aside id="mobile-menu"
    class="fixed top-0 right-0 w-80 max-w-full h-full bg-[#0c0c12] border-l border-[#22222e] z-[9999] p-7 flex flex-col justify-between transform translate-x-full transition-transform duration-300">
    <div>
      <div class="flex items-center justify-between pb-5 border-b border-[#22222e] mb-6">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-full bg-[#161622] border border-[#2a2a3e] text-white font-mono text-[10px] font-bold flex items-center justify-center">ARS</span>
          <span class="font-['Space_Grotesk'] font-bold text-white text-xs tracking-tight">AGUNG RIZKI SAPUTRA</span>
        </div>
        <button id="close-menu" class="w-8 h-8 rounded-full bg-[#161622] border border-[#2a2a3e] text-[#a1a1aa] hover:text-white flex items-center justify-center transition-colors" aria-label="Close menu">
          <i class="fas fa-xmark text-xs"></i>
        </button>
      </div>
      <nav class="flex flex-col gap-3.5 font-mono text-xs uppercase tracking-wider">
        <a href="#home" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Home</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="#work" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Works</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="#about" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Profile</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="#skills" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Capabilities</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="#experience" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Experience</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="#contact" class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Contact</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="all-projects.html" class="mt-4 p-3 rounded-xl bg-[#14141e] border border-[#262638] text-white hover:border-[#2563eb] flex items-center justify-between transition-colors">
          <span class="font-bold text-[#60a5fa]">&rarr; All 16 Projects Archive</span>
          <span class="px-2 py-0.5 rounded-full bg-[#2563eb] text-white text-[10px] font-bold">16</span>
        </a>
      </nav>
    </div>
    <div class="font-mono text-xs text-[#71717a] pt-5 border-t border-[#22222e]">
      <p class="text-white mb-1">agungriskisaputra64@gmail.com</p>
      <p>&copy; 2026 Agung Rizki Saputra</p>
    </div>
  </aside>`;

if (html.includes(oldMobileDrawer)) {
  html = html.replace(oldMobileDrawer, newMobileDrawer);
}

fs.writeFileSync('main.html', html, 'utf8');
console.log('Successfully updated main.html');


// 3. UPDATE ALL-PROJECTS.HTML
console.log('--- Updating all-projects.html ---');
let allProjectsHtml = fs.readFileSync('all-projects.html', 'utf8');

const oldAllProjectsHeader = `  <header id="navbar" class="studio-navbar" aria-label="Archive Navigation">
    <div class="max-w-[1440px] mx-auto px-6 lg:px-12 w-full flex items-center justify-between h-20">
      <a href="main.html" class="brand-monument group flex items-center gap-3 text-decoration-none">
        <span class="w-8 h-8 bg-white text-black font-mono font-bold text-xs flex items-center justify-center rounded-sm group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
          <i class="fas fa-arrow-left text-[11px]"></i>
        </span>
        <span class="font-mono text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#2563eb] transition-colors">
          <span class="hidden sm:inline">Back to Main Portfolio</span>
          <span class="sm:hidden">Portfolio</span>
        </span>
      </a>
      <div class="flex items-center gap-4">
        <div class="language-switch-studio font-mono text-xs" role="group" aria-label="Choose language">
          <button type="button" data-language-toggle="en" class="lang-btn active" aria-pressed="true">EN</button>
          <span class="text-[#404048]">/</span>
          <button type="button" data-language-toggle="id" class="lang-btn" aria-pressed="false">ID</button>
        </div>
        <span class="brand-emblem">
          <span>ARS</span>
          <span class="brand-status-dot"></span>
        </span>
        <span class="font-mono text-xs text-[#71717a] hidden sm:inline-block">Curated Works Archive &bull; 2026</span>
      </div>
    </div>
  </header>`;

const newAllProjectsHeader = `  <header id="navbar" class="studio-luxury-navbar" aria-label="Archive Navigation">
    <!-- Back to Main Portfolio -->
    <a href="main.html" class="brand-mark group" aria-label="Back to Main Portfolio">
      <span class="brand-emblem group-hover:border-[#2563eb] transition-colors">
        <i class="fas fa-arrow-left text-[11px] group-hover:text-[#60a5fa] transition-colors"></i>
      </span>
      <div class="brand-title-wrap">
        <span class="brand-name font-['Space_Grotesk'] group-hover:text-[#60a5fa] transition-colors">MAIN PORTFOLIO</span>
        <span class="brand-subtitle font-mono">Agung Rizki Saputra</span>
      </div>
    </a>

    <!-- Center Catalogue Status Badge -->
    <div class="archive-status-cluster hidden md:flex items-center gap-2">
      <span class="archive-live-dot"></span>
      <span class="font-mono text-xs uppercase tracking-wider text-white font-semibold">Works Archive</span>
      <span class="text-[#404050]">&bull;</span>
      <span class="font-mono text-xs text-[#93c5fd] font-bold">16 Projects</span>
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

if (!allProjectsHtml.includes(oldAllProjectsHeader)) {
  console.error('ERROR: oldAllProjectsHeader not found in all-projects.html!');
  process.exit(1);
}

allProjectsHtml = allProjectsHtml.replace(oldAllProjectsHeader, newAllProjectsHeader);
fs.writeFileSync('all-projects.html', allProjectsHtml, 'utf8');
console.log('Successfully updated all-projects.html');
