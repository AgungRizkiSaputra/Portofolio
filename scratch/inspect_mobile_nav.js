const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');
const ap = fs.readFileSync('all-projects.html', 'utf8');

console.log('=== main.html mobile-menu ===');
const mIdx = main.indexOf('id="mobile-menu"');
if (mIdx !== -1) {
  console.log(main.substring(mIdx, mIdx + 1600));
}

console.log('\n=== all-projects.html navbar ===');
const aIdx = ap.indexOf('id="navbar"');
if (aIdx !== -1) {
  console.log(ap.substring(aIdx, aIdx + 1200));
}
