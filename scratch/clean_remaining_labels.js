const fs = require('fs');

// Clean main.html
let mainHtml = fs.readFileSync('main.html', 'utf8');

const targetBlock = `      <div class="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
        <span
          class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14141e] border border-[#242436] text-[#fda4af] font-bold text-[11px]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#9f1239] animate-pulse"></span>
          PRIMARY IDENTITY
        </span>
        <span class="text-[#404050] hidden sm:inline">&bull;</span>
        <span class="text-[#a1a1aa] font-semibold text-[11px] sm:text-xs">CREATIVE DEVELOPER &bull; UI/UX SPECIALIST
          &bull; SYSTEM ARCHITECT</span>
      </div>`;

if (mainHtml.includes(targetBlock)) {
  mainHtml = mainHtml.replace(targetBlock + '\n', '');
  console.log('Removed PRIMARY IDENTITY from main.html');
} else {
  console.error('Target block not found');
}

mainHtml = mainHtml.replace('<span>Explore Curated Works</span>', '<span>Explore Featured Works</span>');
mainHtml = mainHtml.replace('3. Selected Works — The Interactive Split-Stage Showcase', '3. Featured Works Showcase');

fs.writeFileSync('main.html', mainHtml, 'utf8');

// Clean index.html
let indexHtml = fs.readFileSync('index.html', 'utf8');
indexHtml = indexHtml.replace('<span>Explore Curated Works &bull; 2026</span>', '<span>Enter Portfolio &bull; 2026</span>');
fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Cleaned index.html');
