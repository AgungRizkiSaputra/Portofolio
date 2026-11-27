const fs = require('fs');

console.log('=== main.html script tags ===');
const main = fs.readFileSync('main.html', 'utf8');
const scriptMatches = main.match(/<script[\s\S]*?<\/script>/gi) || [];
scriptMatches.forEach(s => {
  if (s.includes('src=')) console.log(s);
  else console.log(s.substring(0, 150) + '...');
});

console.log('\n=== all-projects.html script tags ===');
const ap = fs.readFileSync('all-projects.html', 'utf8');
const apScripts = ap.match(/<script[\s\S]*?<\/script>/gi) || [];
apScripts.forEach(s => {
  if (s.includes('src=')) console.log(s);
  else console.log(s.substring(0, 150) + '...');
});

console.log('\n=== js/style.js mentions ===');
const js = fs.readFileSync('js/style.js', 'utf8');
const lines = js.split('\n');
lines.forEach((l, i) => {
  if (/gsap|scrolltrigger|lenis/i.test(l)) {
    console.log(`${i + 1}: ${l.trim()}`);
  }
});
