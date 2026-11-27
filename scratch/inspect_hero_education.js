const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const lines = main.split('\n');
console.log('=== main.html lines 160-220 (Hero bottom) ===');
console.log(lines.slice(160, 225).join('\n'));

console.log('\n=== main.html lines 680-760 (Education) ===');
const edIdx = main.indexOf('Education History');
if (edIdx !== -1) {
  console.log(main.substring(edIdx - 100, edIdx + 1000));
}
