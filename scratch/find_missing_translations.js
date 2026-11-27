const fs = require('fs');

const js = fs.readFileSync('js/style.js', 'utf8');
const startMatch = js.indexOf('const masterIdDictionary = {');
const endMatch = js.indexOf('const translations = {');
const dictCode = js.slice(startMatch, endMatch);

const fn = new Function(dictCode + '; return { masterIdDictionary, languageCopy };');
const { masterIdDictionary, languageCopy } = fn();

const allDict = { ...masterIdDictionary, ...languageCopy };

function checkFile(file) {
  const html = fs.readFileSync(file, 'utf8');
  const texts = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
                    .replace(/<[^>]+>/g, '\n')
                    .split('\n')
                    .map(t => t.trim().replace(/\s+/g, ' '))
                    .filter(t => t.length > 2 && !/^[0-9\W]+$/.test(t) && !t.includes('@') && !t.startsWith('http') && t !== 'ARS' && t !== 'AGUNG RIZKI' && t !== 'SAPUTRA.' && t !== 'AGUNG RIZKI SAPUTRA');
  
  const unique = [...new Set(texts)];
  const missing = [];
  unique.forEach(u => {
    if (!allDict[u]) {
      missing.push(u);
    }
  });
  console.log('=== Missing in ' + file + ' (' + missing.length + ') ===');
  missing.forEach(m => console.log('  ' + JSON.stringify(m)));
}

checkFile('main.html');
checkFile('all-projects.html');
