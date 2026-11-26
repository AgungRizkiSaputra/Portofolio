const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');
const stackIdx = main.indexOf('id="stackArena"');
console.log('stackIdx:', stackIdx);
if (stackIdx >= 0) {
  console.log(main.slice(stackIdx - 400, stackIdx + 800));
}
