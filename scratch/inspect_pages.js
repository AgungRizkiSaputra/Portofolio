const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');
const all = fs.readFileSync('all-projects.html', 'utf8');

console.log('=== MAIN.HTML SECTIONS ===');
const mainSections = [];
const secRegex = /<section[^>]*id="([^"]*)"[^>]*>/g;
let m;
while ((m = secRegex.exec(main)) !== null) {
  mainSections.push(m[1]);
}
console.log('Sections:', mainSections);

console.log('\n=== SELECTED WORKS SLIDER IN MAIN.HTML ===');
const carouselIdx = main.indexOf('focus-carousel');
if (carouselIdx >= 0) {
  console.log(main.slice(carouselIdx - 200, carouselIdx + 600));
} else {
  console.log('focus-carousel not found!');
  const worksIdx = main.indexOf('id="works"');
  console.log(main.slice(worksIdx, worksIdx + 600));
}

console.log('\n=== PROFILE SECTION IN MAIN.HTML ===');
const profIdx = main.indexOf('id="profile"');
if (profIdx >= 0) {
  console.log(main.slice(profIdx, profIdx + 800));
}

console.log('\n=== ALL-PROJECTS.HTML CARDS ===');
const cards = (all.match(/<article[\s\S]*?<\/article>/g) || []);
console.log('Total cards in all-projects:', cards.length);
if (cards.length > 0) {
  console.log('Sample Card 1 class and structure:');
  console.log(cards[0].slice(0, 500));
}
