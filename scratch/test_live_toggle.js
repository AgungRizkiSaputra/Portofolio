const fs = require('fs');

// Verify that for all keys in masterIdDictionary, translating to Indonesian works and back to English works
const js = fs.readFileSync('js/style.js', 'utf8');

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

const samples = [
  "holding a bachelor’s degree in",
  ". My focus spans modern web ecosystems, cross-platform mobile engineering, and design systems execution.",
  "Multi-tenant digital wedding invitation SaaS allowing couples to select responsive templates, generate unique guest URLs, and track live RSVP submissions.",
  "Campus Dev Lab — JokiSkripsiku is a full-featured academic and software consultation marketplace built with Next.js 14 App Router, TypeScript, and Supabase PostgreSQL. It provides a secure escrow settlement system (Rekber Direct Settlement), dynamic order status tracking, mentor service catalogs across engineering disciplines, and direct consultation channels to ensure academic project success.",
  "A school learning management platform with dedicated dashboards for administrators, teachers, and students to manage classes, coursework, exams, and progress.",
  "Archive",
  "MAIN PORTFOLIO",
  "Top ↑",
  "Previous Project",
  "Next Project",
  "Close Modal",
  "Software Engineering • Institut Teknologi dan Bisnis Bina Sarana Global",
  "Rekayasa Perangkat Lunak • SMKN 5 Kab. Tangerang"
];

console.log('Sample Translations:');
samples.forEach(s => {
  console.log(`[EN] ${s}`);
  console.log(`[ID] ${fullIdDict[s]}\n`);
});
