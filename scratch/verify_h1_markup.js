const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');
const hIdx = main.indexOf('<h1 class="monument-headline');
const hEnd = main.indexOf('</h1>', hIdx) + 5;
console.log('main.html H1 snippet:\n', main.substring(hIdx, hEnd));
