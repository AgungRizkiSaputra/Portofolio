const fs = require('fs');
const c = fs.readFileSync('scratch/slider_css_unescaped.css', 'utf8');
console.log('--- CHUNK 1 (1200-1700) ---');
console.log(c.slice(1200, 1700));
console.log('--- CHUNK 2 (1700-end) ---');
console.log(c.slice(1700));
