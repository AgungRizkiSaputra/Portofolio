const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/clean-css.js', 'utf8');
const idx = c.indexOf('studio-work-card');
console.log('studio-work-card idx in clean-css.js:', idx);
if (idx >= 0) console.log(c.slice(idx - 100, idx + 1000));

const u = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update-work-slider.js', 'utf8');
const uIdx = u.indexOf('studio-work-card');
console.log('studio-work-card idx in update-work-slider.js:', uIdx);
if (uIdx >= 0) console.log(u.slice(uIdx - 100, uIdx + 1000));
