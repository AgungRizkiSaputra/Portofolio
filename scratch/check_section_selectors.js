const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');

console.log('=== Checking Selectors in main.html ===');
console.log('#home exists:', main.includes('id="home"'));
console.log('#work exists:', main.includes('id="work"'));
console.log('#about exists:', main.includes('id="about"'));
console.log('#skills exists:', main.includes('id="skills"'));
console.log('#experience exists:', main.includes('id="experience"'));
console.log('#contact exists:', main.includes('id="contact"'));

console.log('Pillars in about:');
const aboutIdx = main.indexOf('id="about"');
const aboutEnd = main.indexOf('id="skills"');
const aboutSection = main.substring(aboutIdx, aboutEnd);
const aboutCards = aboutSection.match(/class="[^"]*border[^"]*p-6[^"]*"/g) || [];
console.log('About cards count:', aboutCards.length);

console.log('Skills tokens:');
const skillsIdx = main.indexOf('id="skills"');
const skillsEnd = main.indexOf('id="experience"');
const skillsSection = main.substring(skillsIdx, skillsEnd);
const techTokens = skillsSection.match(/draggable-tech-token/g) || [];
console.log('Tech tokens count:', techTokens.length);

console.log('Experience cards:');
const expIdx = main.indexOf('id="experience"');
const expEnd = main.indexOf('id="contact"');
const expSection = main.substring(expIdx, expEnd);
const expCards = expSection.match(/exp-dramatic-card/g) || [];
console.log('Exp dramatic cards count:', expCards.length);

const ap = fs.readFileSync('all-projects.html', 'utf8');
console.log('Archive cards in all-projects.html:', (ap.match(/archive-project-card/g) || []).length);
console.log('Filter buttons in all-projects.html:', (ap.match(/filter-btn/g) || []).length);
