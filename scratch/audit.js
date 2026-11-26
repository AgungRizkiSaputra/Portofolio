const fs = require('fs');

const html = fs.readFileSync('all-projects.html', 'utf8');
const cards = html.split('<article');

cards.slice(1).forEach((c, i) => {
  const title = (c.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1]?.trim();
  const hasMockup = c.includes('project-mockup-stage');
  const hasImage = c.includes('<img');
  console.log('Card ' + (i + 1) + ': ' + title + ' -> Mockup: ' + hasMockup + ' | Img: ' + hasImage);
});
