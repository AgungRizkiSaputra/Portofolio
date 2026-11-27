const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

console.log('=== Inside #about ===');
const aboutIdx = main.indexOf('id="about"');
const aboutText = main.substring(aboutIdx, aboutIdx + 3000);
console.log(aboutText.substring(0, 1500));

console.log('=== Inside #skills ===');
const skillsIdx = main.indexOf('id="skills"');
const skillsText = main.substring(skillsIdx, skillsIdx + 2000);
console.log(skillsText.substring(0, 1000));
