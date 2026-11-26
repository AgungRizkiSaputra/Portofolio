const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

const aboutIdx = main.indexOf('id="about"');
console.log(main.slice(aboutIdx, aboutIdx + 1200));
