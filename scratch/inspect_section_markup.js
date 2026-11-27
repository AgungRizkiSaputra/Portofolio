const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');

function showSection(id, nextId) {
  const start = main.indexOf(`id="${id}"`);
  const end = nextId ? main.indexOf(`id="${nextId}"`) : main.indexOf('</main>');
  const text = main.substring(start, end !== -1 ? end : start + 1500);
  console.log(`\n================ SECTION #${id} (first 800 chars) ================`);
  console.log(text.substring(0, 800));
}

showSection('about', 'skills');
showSection('skills', 'experience');
showSection('experience', 'contact');
showSection('contact', null);
