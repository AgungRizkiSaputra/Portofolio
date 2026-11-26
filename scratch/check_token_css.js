const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');
const idx = css.indexOf('.draggable-stack-token');
console.log('draggable-stack-token in css:', idx);
if (idx >= 0) {
  console.log(css.slice(idx, idx + 800));
}
