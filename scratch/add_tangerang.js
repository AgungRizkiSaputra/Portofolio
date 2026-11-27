const fs = require('fs');
let js = fs.readFileSync('js/style.js', 'utf8');
const entry = '    "PT Secunity Mitra Teknologi • Tangerang": "PT Secunity Mitra Teknologi • Tangerang",\n';
const insertIdx = js.indexOf('const masterIdDictionary = {') + 'const masterIdDictionary = {'.length;
js = js.substring(0, insertIdx) + '\n' + entry + js.substring(insertIdx);
fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Added Tangerang entry to js/style.js');
