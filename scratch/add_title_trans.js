const fs = require('fs');
let js = fs.readFileSync('js/style.js', 'utf8');
const entry = '    "Agung Rizki Saputra — Creative Developer & UI/UX Engineer": "Agung Rizki Saputra — Pengembang Kreatif & Insinyur UI/UX",\n';
const idx = js.indexOf('const masterIdDictionary = {') + 'const masterIdDictionary = {'.length;
js = js.substring(0, idx) + '\n' + entry + js.substring(idx);
fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Added title translation to js/style.js');
