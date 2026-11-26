const fs = require('fs');
console.log(fs.readFileSync('scratch/portrait_css.css', 'utf8').slice(0, 2000));
