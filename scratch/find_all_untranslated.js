const fs = require('fs');

const js = fs.readFileSync('js/style.js', 'utf8');

// Extract dictionary and copy
const dictMatch = js.match(/const masterIdDictionary = ({[\s\S]+?});\s*\n\s*\/\*/);
if (!dictMatch) {
  console.log('Could not find masterIdDictionary');
  process.exit(1);
}
const copyMatch = js.match(/const languageCopy = ({[\s\S]+?});\s*\n\s*const translations/);
if (!copyMatch) {
  console.log('Could not find languageCopy');
  process.exit(1);
}

const masterIdDictionary = eval('(' + dictMatch[1] + ')');
const languageCopy = eval('(' + copyMatch[1] + ')');

console.log('masterIdDictionary keys:', Object.keys(masterIdDictionary).length);
console.log('languageCopy id keys:', Object.keys(languageCopy.id).length);

function scanHtml(filePath) {
  console.log('\n================ Scanning ' + filePath + ' ================');
  const html = fs.readFileSync(filePath, 'utf8');
  
  const cleanHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<canvas[\s\S]*?<\/canvas>/gi, '');

  const textNodes = [];
  const tagRegex = />([^<]+)</g;
  let match;
  while ((match = tagRegex.exec(cleanHtml)) !== null) {
    const raw = match[1];
    const normalized = raw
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
    if (normalized && normalized.length > 1 && !/^\d+$/.test(normalized) && !/^[0-9\.\-\/\(\)\s,:+]+$/.test(normalized)) {
      textNodes.push(normalized);
    }
  }

  // Also check placeholder, data-title, data-category, data-description, title attributes
  const attrRegex = /(data-title|data-category|data-description|placeholder|title)="([^"]+)"/g;
  while ((match = attrRegex.exec(cleanHtml)) !== null) {
    const raw = match[2];
    const normalized = raw
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&bull;/g, '•')
      .trim()
      .replace(/\s+/g, ' ');
    if (normalized && normalized.length > 1 && !/^\d+$/.test(normalized) && !/^[0-9\.\-\/\(\)\s,:+]+$/.test(normalized)) {
      textNodes.push(normalized);
    }
  }

  const untranslated = [];
  const uniqueNodes = Array.from(new Set(textNodes));
  uniqueNodes.forEach(text => {
    // Check if in languageCopy.en or in masterIdDictionary
    const inEnCopy = Object.values(languageCopy.en).includes(text);
    const inIdDict = masterIdDictionary.hasOwnProperty(text);
    if (!inEnCopy && !inIdDict) {
      if (!text.startsWith('http') && !text.startsWith('images/') && !text.includes('.css') && !text.includes('{') && !text.includes('var(')) {
        untranslated.push(text);
      }
    }
  });

  console.log('Total text nodes found:', uniqueNodes.length);
  console.log('Untranslated count:', untranslated.length);
  untranslated.forEach((t, i) => {
    console.log((i + 1) + '. ' + JSON.stringify(t));
  });
}

scanHtml('main.html');
scanHtml('all-projects.html');
