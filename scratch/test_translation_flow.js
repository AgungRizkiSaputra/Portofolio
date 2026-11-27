const fs = require('fs');

const js = fs.readFileSync('js/style.js', 'utf8');

// Test that translations object has both id and en
const startMatch = js.indexOf('const masterIdDictionary = {');
const endMatch = js.indexOf('let currentLanguage =');
const dictCode = js.slice(startMatch, endMatch);

const fn = new Function(dictCode + '; return { masterIdDictionary, languageCopy, translations };');
const { masterIdDictionary, languageCopy, translations } = fn();

console.log('masterIdDictionary entries:', Object.keys(masterIdDictionary).length);
console.log('translations.id entries:', Object.keys(translations.id).length);
console.log('translations.en entries:', Object.keys(translations.en).length);

// Check key phrases
const testPhrases = [
  'Featured Projects.',
  'Inspect Specs',
  'Technology Stack.',
  'Career Trajectory.',
  "Let's Build Something Exceptional.",
  'Works',
  'Profile',
  'Capabilities',
  'Experience',
  'Software Engineer',
  'AVAILABLE FOR FULL-TIME & CONTRACTS',
  'All Projects (16)',
  'Web Development (9)',
  'Mobile Apps (5)',
  'UI/UX Design (2)',
  'Live →',
  'Code'
];

testPhrases.forEach(p => {
  const trId = translations.id[p];
  console.log(`[EN] "${p}" -> [ID] "${trId || 'MISSING'}"`);
});
