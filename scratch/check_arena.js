const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');
const idx = main.indexOf('id="stackArena"');
console.log(main.slice(idx, idx + 1200));
