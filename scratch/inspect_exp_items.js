const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const eIdx = main.indexOf('id="experience"');
console.log(main.substring(eIdx, eIdx + 2000));
