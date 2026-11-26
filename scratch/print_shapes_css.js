const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_css.js', 'utf8');
const start = c.indexOf('/* ==========================================================================\n   DIVERSE SHAPES FOR TECHNOLOGY STACK TOKENS');
const end = c.indexOf('/* ==========================================================================\n   CURATED ASYMMETRICAL EDITORIAL EXHIBITION GRID', start + 10);
console.log(c.slice(start, end));
