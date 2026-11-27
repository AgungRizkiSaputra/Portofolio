const fs = require('fs');
let css = fs.readFileSync('css/style.css', 'utf8');
css = css.replace('.filter-btn:hover {\n  color: #ffffff;\n  background-color: #1a1a24;\n  border-color: #3b82f6;', '.filter-btn:hover {\n  color: #ffffff;\n  background-color: #1a1a24;\n  border-color: #9f1239;');
css = css.replace('#modal::-webkit-scrollbar-thumb:hover {\n  background: #3b82f6;\n}', '#modal::-webkit-scrollbar-thumb:hover {\n  background: #9f1239;\n}');
fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Fixed blue hexes in css/style.css');
