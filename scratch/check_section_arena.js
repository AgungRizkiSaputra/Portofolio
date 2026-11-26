const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const arenaIdx = main.indexOf('id="stackArena"');
const secStart = main.lastIndexOf('<section', arenaIdx);
console.log(main.slice(secStart, arenaIdx + 250));
