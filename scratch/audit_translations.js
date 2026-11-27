const fs = require('fs');

const js = fs.readFileSync('js/style.js', 'utf8');

// Find dictionary blocks
const startDict = js.indexOf('const masterIdDictionary = {');
const endDict = js.indexOf('};\n\n  const languageCopy =', startDict);
const dictCode = js.substring(startDict + 'const masterIdDictionary = '.length, endDict + 1);

const startCopy = js.indexOf('const languageCopy = {');
const endCopy = js.indexOf('};\n  const translations =', startCopy);
let copyCode = js.substring(startCopy + 'const languageCopy = '.length, endCopy + 1);
copyCode = copyCode.replace('...masterIdDictionary,', '');

const masterIdDictionary = eval('(' + dictCode + ')');
const languageCopy = eval('(' + copyCode + ')');
const fullIdDict = { ...masterIdDictionary, ...languageCopy };

console.log('Total keys in Indonesian dictionary:', Object.keys(fullIdDict).length);

function scanFile(filePath) {
  console.log('\n================ Scanning: ' + filePath + ' ================');
  const html = fs.readFileSync(filePath, 'utf8');

  // Strip script, style, svg, canvas
  const cleanHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<canvas[\s\S]*?<\/canvas>/gi, '');

  const textNodes = [];

  // 1. Text inside tags
  const tagRegex = />([^<]+)</g;
  let m;
  while ((m = tagRegex.exec(cleanHtml)) !== null) {
    const raw = m[1];
    const norm = raw
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&bull;/g, '•')
      .replace(/&mdash;/g, '—')
      .replace(/&ndash;/g, '–')
      .replace(/&rarr;/g, '→')
      .replace(/&copy;/g, '©')
      .trim()
      .replace(/\s+/g, ' ');
    if (norm && norm.length > 1 && !/^\d+$/.test(norm) && !/^[0-9\.\-\/\(\)\s,:+•→]+$/.test(norm)) {
      textNodes.push(norm);
    }
  }

  // 2. Translatable attributes
  const attrRegex = /(data-title|data-category|data-description|placeholder|title|aria-label)="([^"]+)"/g;
  while ((m = attrRegex.exec(cleanHtml)) !== null) {
    const raw = m[2];
    const norm = raw
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&bull;/g, '•')
      .replace(/&mdash;/g, '—')
      .replace(/&ndash;/g, '–')
      .replace(/&rarr;/g, '→')
      .trim()
      .replace(/\s+/g, ' ');
    if (norm && norm.length > 1 && !/^\d+$/.test(norm) && !/^[0-9\.\-\/\(\)\s,:+•→]+$/.test(norm)) {
      textNodes.push(norm);
    }
  }

  const missing = [];
  const unique = Array.from(new Set(textNodes));

  unique.forEach(str => {
    // Exclude technical paths, urls, code identifiers, pure numbers, people names, logos
    if (
      str.startsWith('http') ||
      str.startsWith('images/') ||
      str.startsWith('mailto:') ||
      str.startsWith('tel:') ||
      str.endsWith('.jpeg') ||
      str.endsWith('.jpg') ||
      str.endsWith('.png') ||
      str.endsWith('.css') ||
      str.endsWith('.js') ||
      str.startsWith('font-') ||
      str.startsWith('bg-') ||
      str.startsWith('text-') ||
      str.includes('{') ||
      str.includes('var(') ||
      str === 'ARS' ||
      str === 'EN' ||
      str === 'ID' ||
      str === 'AGUNG RIZKI SAPUTRA' ||
      str === 'Agung Rizki Saputra' ||
      str === 'Agung Rizki'
    ) {
      return;
    }

    if (!fullIdDict.hasOwnProperty(str)) {
      missing.push(str);
    }
  });

  console.log('Total unique candidate strings:', unique.length);
  console.log('MISSING translation count:', missing.length);
  missing.forEach((item, idx) => {
    console.log(`${idx + 1}. "${item}"`);
  });
}

scanFile('main.html');
scanFile('all-projects.html');
