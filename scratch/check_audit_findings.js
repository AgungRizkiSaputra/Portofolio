const fs = require('fs');
const main = fs.readFileSync('main.html', 'utf8');

// Check education section in main.html
const eduIdx = main.indexOf('Track 02');
console.log('--- TRACK 02 IN MAIN.HTML ---');
if (eduIdx >= 0) {
  console.log(main.slice(eduIdx, eduIdx + 1500));
} else {
  console.log('Track 02 not found in main.html!');
}

// Check where &times; or Close Dossier is in main.html
['&times;', 'Close Dossier'].forEach(term => {
  const idx = main.indexOf(term);
  console.log(term, 'in main.html:', idx >= 0);
  if (idx >= 0) console.log(main.slice(idx - 100, idx + 200));
});
