const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_js_engine.js', 'utf8');
const stackIdx = c.indexOf('arena');
console.log(c.slice(stackIdx - 50, stackIdx + 2000));
