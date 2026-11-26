const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_main_html.js', 'utf8');
const arenaStart = c.indexOf('const newArenaContent');
const arenaEnd = c.indexOf('const newCareerLedgerContent');
console.log('ARENA LENGTH:', arenaEnd - arenaStart);
console.log(c.slice(arenaStart, arenaStart + 1500));
