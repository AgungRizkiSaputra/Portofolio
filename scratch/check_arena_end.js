const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const arenaIdx = main.indexOf('id="stackArena"');
const pyIdx = main.indexOf('data-tech="python"', arenaIdx);
console.log(main.slice(pyIdx, pyIdx + 300));
