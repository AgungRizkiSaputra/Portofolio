const fs = require('fs');

let js = fs.readFileSync('js/style.js', 'utf8');

const additions = {
  "AGUNG": "AGUNG",
  "RIZKI": "RIZKI"
};

const insertIdx = js.indexOf('const masterIdDictionary = {') + 'const masterIdDictionary = {'.length;
let addStr = '\n';
for (const [k, v] of Object.entries(additions)) {
  if (!js.includes(`"${k}":`)) {
    addStr += `    ${JSON.stringify(k)}: ${JSON.stringify(v)},\n`;
  }
}

js = js.substring(0, insertIdx) + addStr + js.substring(insertIdx);
fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Added AGUNG and RIZKI to masterIdDictionary');
