const fs = require('fs');
const html = fs.readFileSync('all-projects.html', 'utf8');

['Pockiva', 'Qoro', 'QurbanQu', 'RPS Academic', 'Headline Hub', 'The Global Vote', 'RzResto'].forEach(title => {
  const idx = html.indexOf(title);
  if (idx < 0) return;
  const card = html.slice(idx, idx + 4000);
  const imgMatch = card.match(/data-image="([^"]*)"/);
  const leftMatch = card.match(/data-mockup-left="([^"]*)"/);
  const rightMatch = card.match(/data-mockup-right="([^"]*)"/);
  console.log(title, '->', {
    img: imgMatch ? imgMatch[1] : null,
    left: leftMatch ? leftMatch[1] : null,
    right: rightMatch ? rightMatch[1] : null
  });
});
