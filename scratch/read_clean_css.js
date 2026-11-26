const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/clean-css.js', 'utf8');
console.log('clean-css.js size:', c.length);
console.log(c.slice(0, 3000));
