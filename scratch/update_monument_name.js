const fs = require('fs');

// 1. UPDATE CSS/STYLE.CSS
console.log('--- Updating css/style.css ---');
let css = fs.readFileSync('css/style.css', 'utf8');

// Update .brand-name & .brand-subtitle in navbar
const targetBrandNameOld = `.brand-name {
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
}`;

const targetBrandNameNew = `.brand-name {
  font-size: 0.92rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #ffffff;
  line-height: 1.15;
  transition: color 0.2s ease;
}

.brand-mark:hover .brand-name {
  color: #60a5fa;
}

.brand-subtitle {
  font-size: 0.62rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #8b8b9e;
  line-height: 1;
  margin-top: 2px;
}`;

if (!css.includes(targetBrandNameOld)) {
  console.error('ERROR: targetBrandNameOld not found in css/style.css');
  process.exit(1);
}
css = css.replace(targetBrandNameOld, targetBrandNameNew);

// Add .monument-headline styles right after Typography Utilities
const targetTypographyUtils = `/* --------------------------------------------------------------------------
   Typography Utilities
   -------------------------------------------------------------------------- */
.font-display {
  font-family: var(--font-display);
}

.font-sans {
  font-family: var(--font-sans);
}

.font-mono {
  font-family: var(--font-mono);
}`;

const monumentalHeadlineCss = `/* --------------------------------------------------------------------------
   Typography Utilities
   -------------------------------------------------------------------------- */
.font-display {
  font-family: var(--font-display);
}

.font-sans {
  font-family: var(--font-sans);
}

.font-mono {
  font-family: var(--font-mono);
}

/* ==========================================================================
   MONUMENTAL TYPOGRAPHIC HEADLINE (HERO IDENTITY)
   High-impact architectural display type for primary identity presentation
   Zero gradients, pure architectural luxury typography
   ========================================================================== */
.monument-headline {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: clamp(3.75rem, 11vw, 9.8rem);
  font-weight: 900;
  line-height: 0.88;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
  margin: 0;
  color: #ffffff;
  user-select: none;
  transition: letter-spacing 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.monument-headline .monument-line {
  display: block;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.35s ease;
}

.monument-headline:hover .monument-line:first-child {
  transform: translateX(6px);
}

.monument-headline:hover .monument-line:last-child {
  transform: translateX(12px);
  color: #2563eb;
}`;

if (!css.includes(targetTypographyUtils)) {
  console.error('ERROR: targetTypographyUtils not found in css/style.css');
  process.exit(1);
}
css = css.replace(targetTypographyUtils, monumentalHeadlineCss);

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Successfully updated css/style.css with monumental headline styling');


// 2. UPDATE MAIN.HTML
console.log('--- Updating main.html ---');
let mainHtml = fs.readFileSync('main.html', 'utf8');

const oldMainMonumentDiv = `    <!-- The Monumental Typographic Headline -->
    <div class="py-12 lg:py-16 select-none">
      <div class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
        <span class="w-2 h-2 bg-[#2563eb] inline-block"></span>
        <span>CREATIVE DEVELOPER &bull; UI/UX SPECIALIST &bull; SYSTEM ARCHITECT</span>
      </div>
      <h1 class="monument-headline tracking-tighter">
        <span class="hover:text-[#2563eb] transition-colors duration-300">AGUNG RIZKI</span>
        <span class="text-white hover:text-[#2563eb] transition-colors duration-300">SAPUTRA.</span>
      </h1>
    </div>`;

const newMainMonumentDiv = `    <!-- The Monumental Typographic Headline -->
    <div class="py-10 lg:py-16 select-none">
      <div class="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14141e] border border-[#242436] text-[#60a5fa] font-bold text-[11px]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse"></span>
          PRIMARY IDENTITY
        </span>
        <span class="text-[#404050] hidden sm:inline">&bull;</span>
        <span class="text-[#a1a1aa] font-semibold text-[11px] sm:text-xs">CREATIVE DEVELOPER &bull; UI/UX SPECIALIST &bull; SYSTEM ARCHITECT</span>
      </div>
      <h1 class="monument-headline tracking-tighter" aria-label="Agung Rizki Saputra">
        <span class="monument-line hover:text-[#2563eb] transition-colors duration-300">AGUNG RIZKI</span>
        <span class="monument-line text-white hover:text-[#2563eb] transition-colors duration-300">SAPUTRA<span class="text-[#2563eb]">.</span></span>
      </h1>
    </div>`;

if (!mainHtml.includes(oldMainMonumentDiv)) {
  console.error('ERROR: oldMainMonumentDiv not found in main.html');
  process.exit(1);
}
mainHtml = mainHtml.replace(oldMainMonumentDiv, newMainMonumentDiv);
fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('Successfully updated main.html');


// 3. UPDATE INDEX.HTML
console.log('--- Updating index.html ---');
let indexHtml = fs.readFileSync('index.html', 'utf8');

const oldIndexMain = `    <!-- Top Status Identity Pill -->
    <div
      class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#121216] border border-[#22222a] rounded-sm font-mono text-[11px] text-[#a1a1aa] mb-6 tracking-widest uppercase">
      <span class="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
      <span>Agung Rizki Saputra &bull; Creative Developer &bull; 2026</span>
    </div>

    <!-- Impact Display Title: PORTFOLIO -->
    <h1 class="index-hero-title mb-4">
      <span class="reveal-title-track">
        <span class="reveal-title-text">PORTFOLIO<span class="text-[#2563eb]">.</span></span>
      </span>
    </h1>`;

const newIndexMain = `    <!-- Top Status Identity Pill -->
    <div
      class="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#14141e] border border-[#262638] rounded-full font-mono text-xs text-[#a1a1aa] mb-6 tracking-widest uppercase">
      <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
      <span class="text-white font-bold">PORTFOLIO ARCHIVE</span>
      <span class="text-[#404050]">&bull;</span>
      <span class="text-[#60a5fa] font-semibold">2026 EDITION</span>
    </div>

    <!-- Impact Monumental Display Title: AGUNG RIZKI SAPUTRA -->
    <h1 class="index-hero-title mb-4" aria-label="Agung Rizki Saputra">
      <span class="reveal-title-track">
        <span class="reveal-title-text">AGUNG RIZKI</span>
      </span>
      <span class="reveal-title-track">
        <span class="reveal-title-text">SAPUTRA<span class="text-[#2563eb]">.</span></span>
      </span>
    </h1>`;

if (!indexHtml.includes(oldIndexMain)) {
  console.error('ERROR: oldIndexMain not found in index.html');
  process.exit(1);
}
indexHtml = indexHtml.replace(oldIndexMain, newIndexMain);
fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Successfully updated index.html');
