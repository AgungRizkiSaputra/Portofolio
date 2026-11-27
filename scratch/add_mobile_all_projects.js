const fs = require('fs');

console.log('=== 1. Updating main.html mobile-menu and controls ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');

// 1. Add "All Projects" link in mobile drawer #mobile-menu
const targetNav = `<a href="#experience"
          class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Experience</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>`;

const allProjectsMobileLink = `<a href="#experience"
          class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between">
          <span>Experience</span>
          <i class="fas fa-arrow-right text-[10px] text-[#404050]"></i>
        </a>
        <a href="all-projects.html"
          class="mobile-nav-link text-[#a1a1aa] hover:text-white hover:translate-x-1 transition-all py-1.5 flex items-center justify-between group">
          <span class="flex items-center gap-2">
            <span>All Projects</span>
            <span class="archive-count-badge">16</span>
          </span>
          <i class="fas fa-arrow-up-right-from-square text-[10px] text-[#71717a] group-hover:text-[#fda4af] transition-colors"></i>
        </a>`;

if (mainHtml.includes(targetNav)) {
  mainHtml = mainHtml.replace(targetNav, allProjectsMobileLink);
  console.log('Added All Projects link to mobile-menu in main.html');
} else {
  console.warn('Target nav not found in main.html');
}

// 2. In Featured Projects section, ensure the All Projects / Archive link is visible on mobile too
const oldFeaturedArchiveLink = `<a href="all-projects.html"
          class="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-white hover:text-[#9f1239] uppercase tracking-wider font-bold underline underline-offset-4 pl-4 border-l border-[#22222a]">
          <span>Archive (16) &rarr;</span>
        </a>`;

const newFeaturedArchiveLink = `<a href="all-projects.html"
          class="inline-flex items-center gap-2 font-mono text-xs text-white hover:text-[#9f1239] uppercase tracking-wider font-bold underline underline-offset-4 pl-3 sm:pl-4 border-l border-[#22222a]">
          <span>All Projects (16) &rarr;</span>
        </a>`;

if (mainHtml.includes(oldFeaturedArchiveLink)) {
  mainHtml = mainHtml.replace(oldFeaturedArchiveLink, newFeaturedArchiveLink);
  console.log('Updated Featured Projects archive link to be visible on mobile as well');
} else {
  console.warn('Old featured archive link not found in main.html');
}

fs.writeFileSync('main.html', mainHtml, 'utf8');

console.log('=== 2. Add translations to js/style.js ===');
let js = fs.readFileSync('js/style.js', 'utf8');

const additions = {
  "All Projects": "Semua Proyek",
  "All Projects (16)": "Semua Proyek (16)",
  "All Projects (16) →": "Semua Proyek (16) →",
  "All Projects (16) &rarr;": "Semua Proyek (16) →"
};

const insertIdx = js.indexOf('const masterIdDictionary = {') + 'const masterIdDictionary = {'.length;
let addStr = '\n';
for (const [k, v] of Object.entries(additions)) {
  if (!js.includes(`"${k}":`)) {
    addStr += `    ${JSON.stringify(k)}: ${JSON.stringify(v)},\n`;
  }
}

if (addStr.trim()) {
  js = js.substring(0, insertIdx) + addStr + js.substring(insertIdx);
  fs.writeFileSync('js/style.js', js, 'utf8');
  console.log('Added new All Projects translations to js/style.js');
} else {
  console.log('Translations already exist in js/style.js');
}
