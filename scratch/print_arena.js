const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_main_html.js', 'utf8');
const start = c.indexOf('const newArenaContent');
const end = c.indexOf('// ============================================================================', start + 10);
console.log(c.slice(start, end));
