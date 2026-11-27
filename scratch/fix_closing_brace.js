const fs = require('fs');

let js = fs.readFileSync('js/style.js', 'utf8');

// Replace "  }\n});\n\n// 12. 3D Card Arc Carousel" with "  }\n\n  // 12. 3D Card Arc Carousel"
const target = '    }\n  }\n});\n\n// 12. 3D Card Arc Carousel';
const replacement = '    }\n  }\n\n  // --------------------------------------------------------------------------\n  // 12. 3D Card Arc Carousel';

if (js.includes(target)) {
  js = js.replace(target, replacement);
  fs.writeFileSync('js/style.js', js, 'utf8');
  console.log('Removed extra closing brace before Section 12.');
} else {
  console.log('Target string not found, searching alternative...');
  const idx = js.indexOf('archiveCards.length > 0');
  console.log(js.substring(idx, idx + 300));
}
