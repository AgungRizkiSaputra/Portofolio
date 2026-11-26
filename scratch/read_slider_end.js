const fs = require('fs');
const c = fs.readFileSync('scratch/slider_css_unescaped.css', 'utf8');
console.log(c.slice(1500));
