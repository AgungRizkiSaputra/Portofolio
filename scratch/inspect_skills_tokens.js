const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const sIdx = main.indexOf('id="skills"');
console.log(main.substring(sIdx + 600, sIdx + 2000));
