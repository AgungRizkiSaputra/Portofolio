const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');

['sculpted-portrait', 'focus-carousel', 'stack-drag-arena'].forEach(term => {
  const idx = css.indexOf(term);
  console.log('--- ' + term + ' ---');
  if (idx >= 0) {
    console.log(css.slice(idx, idx + 400));
  } else {
    console.log('Not found');
  }
});
