const fs = require('fs');
const html = fs.readFileSync('all-projects.html', 'utf8');

// Check Card 10, 11, 12, 16 in all-projects.html
for (let i = 9; i <= 16; i++) {
  const cardComment = `<!-- CARD ${i < 10 ? '0' + i : i}:`;
  const idx = html.indexOf(cardComment);
  if (idx >= 0) {
    console.log(`=== CARD ${i} ===`);
    console.log(html.slice(idx, idx + 500));
  }
}
