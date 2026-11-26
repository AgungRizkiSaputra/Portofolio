const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const arenaIdx = main.indexOf('id="stackArena"');
console.log('--- AROUND STACK ARENA ---');
console.log(main.slice(arenaIdx + 3000, arenaIdx + 3800));

console.log('--- BOTTOM OF MAIN.HTML ---');
console.log(main.slice(main.length - 800));
