const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');

const hIdx = main.indexOf('<h1 class="monument-headline');
const hEnd = main.indexOf('</h1>', hIdx) + 5;
const rawH1 = main.substring(hIdx, hEnd);
console.log('Original H1:\n', rawH1);

// Test splitting logic:
// If monument-line is on spans:
// span 1: AGUNG RIZKI
// span 2: SAPUTRA.
// If we want line 1: AGUNG RIZKI, line 2: SAPUTRA.
// Or inline on wide screen:
// In CSS:
// .monument-line { display: inline-block; white-space: nowrap; }
