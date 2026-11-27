const fs = require('fs');
const http = require('http');

console.log('=== 1. Checking Zero Gradients ===');
const files = ['main.html', 'all-projects.html', 'index.html', 'css/style.css', 'js/style.js'];
let gradientErrors = 0;
files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  // Match linear-gradient or radial-gradient
  const matches = content.match(/(linear|radial)-gradient/gi);
  if (matches) {
    console.error(`FAILED: ${f} has ${matches.length} gradient occurrences!`);
    gradientErrors++;
  } else {
    console.log(`PASS: ${f} has 0 gradients.`);
  }
});

console.log('\n=== 2. Checking Blue Hexes ===');
const bluePattern = /#(?:2563eb|3b82f6|60a5fa|93c5fd|1d4ed8|1e40af|1e3a8a|0284c7|0369a1|0ea5e9|38bdf8)/gi;
let blueErrors = 0;
files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const matches = content.match(bluePattern);
  if (matches) {
    console.error(`FAILED: ${f} has ${matches.length} generic blue hexes!`);
    blueErrors++;
  } else {
    console.log(`PASS: ${f} has 0 generic blue hexes.`);
  }
});

console.log('\n=== 3. Checking HTML Tag Balance ===');
['main.html', 'all-projects.html', 'index.html'].forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  ['div', 'header', 'nav', 'main', 'footer', 'section', 'article', 'aside', 'button'].forEach(tag => {
    const opens = (html.match(new RegExp(`<${tag}(\\s|>|/)`, 'gi')) || []).length;
    const closes = (html.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (opens !== closes) {
      console.warn(`WARN: ${f} <${tag}> tag count: ${opens} opens, ${closes} closes`);
    } else {
      console.log(`PASS: ${f} <${tag}> tags balanced (${opens}/${closes})`);
    }
  });
});

console.log('\n=== 4. Checking Navbar Elements in HTML ===');
['main.html', 'all-projects.html'].forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  console.log(`${f} has #navbar:`, html.includes('id="navbar"'));
  console.log(`${f} has nav-collapsed-cue:`, html.includes('class="nav-collapsed-cue"'));
});

console.log('\n=== 5. Testing HTTP Endpoints ===');
const endpoints = ['/main.html', '/all-projects.html', '/index.html', '/css/style.css', '/js/style.js'];
let tested = 0;
endpoints.forEach(p => {
  http.get('http://localhost:3000' + p, res => {
    console.log(`HTTP GET ${p} -> Status ${res.statusCode}`);
    tested++;
    if (tested === endpoints.length) {
      console.log('\nALL CHECKS COMPLETE!');
    }
  }).on('error', err => {
    console.error(`HTTP GET ${p} error:`, err.message);
  });
});
