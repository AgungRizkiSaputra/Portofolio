const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');

console.log('=== Checking Target Markup in main.html ===');
console.log('Hero actions wrapper:');
const hIdx = main.indexOf('id="home"');
const heroText = main.substring(hIdx, hIdx + 1500);
console.log(heroText.substring(0, 1000));

console.log('\n=== Checking Pillar Cards in #about ===');
const abIdx = main.indexOf('id="about"');
const abText = main.substring(abIdx, abIdx + 3000);
const pIdx = abText.indexOf('Architectural Pillars');
if (pIdx !== -1) {
  console.log(abText.substring(pIdx, pIdx + 800));
}

console.log('\n=== Checking Experience Rows in #experience ===');
const exIdx = main.indexOf('id="experience"');
const exText = main.substring(exIdx, exIdx + 3000);
const rIdx = exText.indexOf('<!-- ROLE 01 -->');
if (rIdx !== -1) {
  console.log(exText.substring(rIdx, rIdx + 800));
}
