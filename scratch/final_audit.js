const fs = require('fs');

console.log('=== RUNNING FINAL COMPREHENSIVE VERIFICATION AUDIT ===\n');

// 1. Zero Gradients Audit
['main.html', 'all-projects.html', 'css/style.css', 'js/style.js'].forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const gradients = (content.match(/gradient/gi) || []).length;
  console.log(`[Zero Gradients] ${file}: ${gradients} gradient matches found.`);
  if (gradients > 0) {
    const lines = content.split('\n');
    lines.forEach((l, i) => {
      if (/gradient/i.test(l)) console.log(`   Line ${i+1}: ${l.trim()}`);
    });
  }
});

// 2. Tech Stack Tokens & Shapes in main.html
const main = fs.readFileSync('main.html', 'utf8');
const shapes = ['stack-shape-hex', 'stack-shape-circle', 'stack-shape-pill', 'stack-shape-tile', 'stack-shape-chamfer', 'stack-shape-square'];
console.log('\n[Tech Stack Shapes in main.html]:');
shapes.forEach(shape => {
  const count = (main.match(new RegExp(shape, 'g')) || []).length;
  console.log(`  - ${shape}: ${count} occurrences`);
});

// 3. Tech Stack CSS in css/style.css
const css = fs.readFileSync('css/style.css', 'utf8');
console.log('\n[Tech Stack Shapes in css/style.css]:');
shapes.forEach(shape => {
  const present = css.includes('.' + shape);
  console.log(`  - .${shape}: ${present ? 'PRESENT' : 'MISSING'}`);
});
console.log(`  - .draggable-stack-token: ${css.includes('.draggable-stack-token') ? 'PRESENT' : 'MISSING'}`);

// 4. Career Ledger Education Check
console.log('\n[Career Ledger Institutions]:');
console.log('  - Institut Bina Sarana Global in main.html:', main.includes('Institut Teknologi dan Bisnis Bina Sarana Global'));
console.log('  - SMKN 5 Kab. Tangerang in main.html:', main.includes('SMKN 5 Kab. Tangerang'));
console.log('  - Any "universitas" in main.html:', /universitas/i.test(main));

// 5. Modal Checks in both pages
['main.html', 'all-projects.html'].forEach(file => {
  const html = fs.readFileSync(file, 'utf8');
  const hasModal = html.includes('id="modal"');
  const hasVectorClose = html.includes('id="closeModal"') && html.includes('fa-xmark');
  const hasPlainTextClose = html.includes('&times;') || html.includes('Close Dossier');
  console.log(`\n[Modal in ${file}]:`);
  console.log(`  - Modal present: ${hasModal}`);
  console.log(`  - Vector close icon (fa-xmark): ${hasVectorClose}`);
  console.log(`  - Any awkward plain text close: ${hasPlainTextClose}`);
});

// 6. All Projects Checks
const allHtml = fs.readFileSync('all-projects.html', 'utf8');
const cardCount = (allHtml.match(/class="[^"]*archive-project-card[^"]*"/g) || []).length;
const detailBtnCount = (allHtml.match(/<span>Project Details<\/span>/g) || []).length;
const darkFooter = allHtml.includes('bg-[#09090c]') && allHtml.includes('border-t border-[#22222a]');
console.log('\n[All-Projects Page Verification]:');
console.log(`  - Total project cards: ${cardCount}`);
console.log(`  - "Project Details" action buttons: ${detailBtnCount}`);
console.log(`  - Dark Minimalist Footer (matching main.html): ${darkFooter}`);

console.log('\n=== AUDIT COMPLETED ===');
