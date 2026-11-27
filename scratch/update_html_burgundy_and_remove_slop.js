const fs = require('fs');

console.log('=== STEP 2: Updating main.html ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');

// 1. Remove Selected Works eyebrow
const oldWorksEyebrow = `        <div class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
          <span class="w-2 h-2 bg-[#2563eb] inline-block"></span>
          <span>Selected Works</span>
        </div>
        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Selected Works.
        </h2>`;

const newWorksEyebrow = `        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Featured <span class="text-[#9f1239]">Projects.</span>
        </h2>`;

if (mainHtml.includes(oldWorksEyebrow)) {
  mainHtml = mainHtml.replace(oldWorksEyebrow, newWorksEyebrow);
  console.log('Removed Selected Works eyebrow in main.html');
} else {
  console.warn('Warning: oldWorksEyebrow not matched');
}

// 2. Remove Profile & Approach eyebrow
const oldProfileEyebrow = `        <div class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-3">
          Profile &amp; Approach
        </div>
        <h2
          class="text-3xl sm:text-5xl font-extrabold font-['Space_Grotesk'] text-white tracking-tight uppercase leading-tight mb-8">
          Aesthetic Poise Meets Defensive Engineering.
        </h2>`;

const newProfileEyebrow = `        <h2
          class="text-3xl sm:text-5xl font-extrabold font-['Space_Grotesk'] text-white tracking-tight uppercase leading-tight mb-8">
          Aesthetic Poise Meets <span class="text-[#9f1239]">Defensive Engineering.</span>
        </h2>`;

if (mainHtml.includes(oldProfileEyebrow)) {
  mainHtml = mainHtml.replace(oldProfileEyebrow, newProfileEyebrow);
  console.log('Removed Profile & Approach eyebrow in main.html');
} else {
  console.warn('Warning: oldProfileEyebrow not matched');
}

// 3. Remove Technology Stack eyebrow
const oldSkillsEyebrow = `        <div class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
          <span class="w-2 h-2 bg-[#2563eb] inline-block"></span>
          <span>Core Competencies &amp; Toolchain</span>
        </div>
        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Technology Stack.
        </h2>`;

const newSkillsEyebrow = `        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Technology <span class="text-[#9f1239]">Stack.</span>
        </h2>`;

if (mainHtml.includes(oldSkillsEyebrow)) {
  mainHtml = mainHtml.replace(oldSkillsEyebrow, newSkillsEyebrow);
  console.log('Removed Core Competencies & Toolchain eyebrow in main.html');
} else {
  console.warn('Warning: oldSkillsEyebrow not matched');
}

// 4. Remove Career Ledger eyebrow
const oldExperienceEyebrow = `        <div class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
          <span class="w-2 h-2 bg-[#2563eb] inline-block"></span>
          <span>Career Ledger</span>
        </div>
        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Career Ledger.
        </h2>`;

const newExperienceEyebrow = `        <h2 class="text-4xl sm:text-6xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase">
          Career <span class="text-[#9f1239]">Trajectory.</span>
        </h2>`;

if (mainHtml.includes(oldExperienceEyebrow)) {
  mainHtml = mainHtml.replace(oldExperienceEyebrow, newExperienceEyebrow);
  console.log('Removed Career Ledger eyebrow in main.html');
} else {
  console.warn('Warning: oldExperienceEyebrow not matched');
}

// 5. Remove DIRECT CONTACT eyebrow
const oldContactEyebrow = `      <div
        class="font-mono text-xs text-[#2563eb] font-bold uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
        <span class="w-2 h-2 bg-[#2563eb] inline-block"></span>
        <span>DIRECT CONTACT</span>
      </div>
      <h2
        class="text-4xl sm:text-7xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase leading-none mb-8 text-center">
        Let's Build Something Exceptional.
      </h2>`;

const newContactEyebrow = `      <h2
        class="text-4xl sm:text-7xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white uppercase leading-none mb-8 text-center">
        Let's Build Something <span class="text-[#9f1239]">Exceptional.</span>
      </h2>`;

if (mainHtml.includes(oldContactEyebrow)) {
  mainHtml = mainHtml.replace(oldContactEyebrow, newContactEyebrow);
  console.log('Removed DIRECT CONTACT eyebrow in main.html');
} else {
  console.warn('Warning: oldContactEyebrow not matched');
}

// Replace all blue references in main.html with Burgundy
mainHtml = mainHtml.replace(/#2563eb/g, '#9f1239');
mainHtml = mainHtml.replace(/#1d4ed8/g, '#be123c');
mainHtml = mainHtml.replace(/#60a5fa/g, '#fda4af');
mainHtml = mainHtml.replace(/#93c5fd/g, '#fecdd3');
mainHtml = mainHtml.replace(/#00f0ff/g, '#fda4af');

fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('Successfully updated main.html with Burgundy theme');


// =========================================================================
// STEP 3: Updating all-projects.html
// =========================================================================
console.log('\n=== STEP 3: Updating all-projects.html ===');
let allProjectsHtml = fs.readFileSync('all-projects.html', 'utf8');

const oldAllProjectsNavbar = `  <header id="navbar" class="studio-luxury-navbar" aria-label="Archive Navigation">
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

const newAllProjectsNavbar = `  <header id="navbar" class="studio-architectural-header" aria-label="Archive Navigation">
    <div class="w-full max-w-[1440px] mx-auto flex items-center justify-between">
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
    </div>
  </header>`;

if (allProjectsHtml.includes(oldAllProjectsNavbar)) {
  allProjectsHtml = allProjectsHtml.replace(oldAllProjectsNavbar, newAllProjectsNavbar);
  console.log('Replaced navbar in all-projects.html');
} else {
  console.warn('Warning: oldAllProjectsNavbar not found');
}

// Remove "Curated Works Catalogue" eyebrow in all-projects.html
const oldCatalogueEyebrow = `      <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#121216] border border-[#22222a] rounded-sm font-mono text-[10px] text-[#2563eb] font-bold uppercase tracking-widest mb-4">
        <span>Curated Works Catalogue</span>
      </div>`;

if (allProjectsHtml.includes(oldCatalogueEyebrow)) {
  allProjectsHtml = allProjectsHtml.replace(oldCatalogueEyebrow, '');
  console.log('Removed Curated Works Catalogue eyebrow in all-projects.html');
}

// Replace all blue references in all-projects.html with Burgundy
allProjectsHtml = allProjectsHtml.replace(/#2563eb/g, '#9f1239');
allProjectsHtml = allProjectsHtml.replace(/#1d4ed8/g, '#be123c');
allProjectsHtml = allProjectsHtml.replace(/#60a5fa/g, '#fda4af');
allProjectsHtml = allProjectsHtml.replace(/#93c5fd/g, '#fda4af');

fs.writeFileSync('all-projects.html', allProjectsHtml, 'utf8');
console.log('Successfully updated all-projects.html with Burgundy theme');


// =========================================================================
// STEP 4: Updating index.html
// =========================================================================
console.log('\n=== STEP 4: Updating index.html ===');
let indexHtml = fs.readFileSync('index.html', 'utf8');

// Update top status identity pill and title in index.html
const oldIndexTop = `    <!-- Top Status Identity Pill -->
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

const newIndexTop = `    <!-- Top Status Identity Pill -->
    <div
      class="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#140a10] border border-[#3b1523] rounded-sm font-mono text-xs text-[#e2dbe0] mb-8 tracking-widest uppercase">
      <span class="w-2 h-2 rounded-full bg-[#9f1239] animate-pulse"></span>
      <span class="text-white font-bold">PORTFOLIO</span>
      <span class="text-[#4a1829]">&bull;</span>
      <span class="text-[#fda4af] font-semibold">2026</span>
    </div>

    <!-- Impact Monumental Display Title: AGUNG RIZKI SAPUTRA -->
    <h1 class="index-hero-title mb-4" aria-label="Agung Rizki Saputra">
      <span class="reveal-title-track">
        <span class="reveal-title-text">AGUNG RIZKI</span>
      </span>
      <span class="reveal-title-track">
        <span class="reveal-title-text">SAPUTRA<span class="text-[#9f1239]">.</span></span>
      </span>
    </h1>`;

if (indexHtml.includes(oldIndexTop)) {
  indexHtml = indexHtml.replace(oldIndexTop, newIndexTop);
  console.log('Updated top pill and title in index.html');
}

// Replace all blue references in index.html with Burgundy
indexHtml = indexHtml.replace(/#2563eb/g, '#9f1239');
indexHtml = indexHtml.replace(/#1d4ed8/g, '#be123c');
indexHtml = indexHtml.replace(/#60a5fa/g, '#fda4af');

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Successfully updated index.html with Burgundy theme');


// =========================================================================
// STEP 5: Updating js/style.js
// =========================================================================
console.log('\n=== STEP 5: Updating js/style.js ===');
let js = fs.readFileSync('js/style.js', 'utf8');

// Update signature cobalt blue in constellation to burgundy
js = js.replace('"52, 87, 213"', '"159, 18, 57"');
js = js.replace('bg-[#00f0ff]', 'bg-[#9f1239]');

fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Successfully updated js/style.js');
