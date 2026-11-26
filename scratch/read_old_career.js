const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_main_html.js', 'utf8');
const careerIdx = c.indexOf('CAREER LEDGER');
console.log(c.slice(careerIdx, careerIdx + 2500));
