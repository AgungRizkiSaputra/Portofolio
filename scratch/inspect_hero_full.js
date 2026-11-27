const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');
const hIdx = main.indexOf('id="home"');
const hEnd = main.indexOf('id="work"');
console.log(main.substring(hIdx, hEnd));
