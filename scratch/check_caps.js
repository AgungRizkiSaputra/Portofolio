const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');
const arenaStart = main.indexOf('<section id="capabilities"');
const arenaEnd = main.indexOf('</section>', arenaStart) + 10;
console.log(main.slice(arenaStart, arenaStart + 1200));
