const fs = require('fs');
const html = fs.readFileSync('all-projects.html', 'utf8');

const cards = html.split('<article');
console.log('Cards count:', cards.length - 1);

cards.slice(1).forEach((c, idx) => {
  const title = (c.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1]?.trim();
  const cat = (c.match(/data-category="([^"]*)"/) || [])[1];
  const stages = (c.match(/class="project-mockup-stage"/g) || []).length;
  const buttons = (c.match(/class="[^"]*project-detail-btn[^"]*"/g) || []).length;
  console.log(`Card ${idx+1}: [${cat}] ${title} | MockupStages: ${stages} | DetailBtns: ${buttons}`);
});
