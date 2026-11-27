const fs = require('fs');

const html = fs.readFileSync('all-projects.html', 'utf8');

// Find all <p class="text-sm text-[#cbd5e1]...
const regex = /<p class="text-sm text-\[#cbd5e1\][^"]*">([\s\S]*?)<\/p>/gi;
let match;
const descriptions = [];

while ((match = regex.exec(html)) !== null) {
  const norm = match[1].trim().replace(/\s+/g, ' ');
  descriptions.push(norm);
}

console.log('Found card descriptions in all-projects.html:', descriptions.length);
descriptions.forEach((d, i) => {
  console.log((i+1) + ': ' + d);
});
