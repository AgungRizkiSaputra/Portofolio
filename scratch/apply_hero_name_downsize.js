const fs = require('fs');

console.log('=== Step 1: Update css/style.css monument-headline size ===');
let css = fs.readFileSync('css/style.css', 'utf8');

const oldMonumentCss = `.monument-headline {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: clamp(3.75rem, 11vw, 9.8rem);
  font-weight: 900;
  line-height: 0.88;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
  margin: 0;
  color: #ffffff;
  user-select: none;
  transition: letter-spacing 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.monument-headline .monument-line {
  display: block;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.35s ease;
}`;

const newMonumentCss = `.monument-headline {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
  gap: 0.08em;
  margin: 0;
  color: #ffffff;
  user-select: none;
  transition: letter-spacing 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.monument-headline .monument-line {
  display: flex;
  align-items: baseline;
  gap: 0.28em;
  white-space: nowrap;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.35s ease;
}`;

if (css.includes(oldMonumentCss)) {
  css = css.replace(oldMonumentCss, newMonumentCss);
  fs.writeFileSync('css/style.css', css, 'utf8');
  console.log('Updated monument-headline in css/style.css');
} else {
  console.warn('oldMonumentCss exact match not found, looking for .monument-headline...');
  const idx = css.indexOf('.monument-headline {');
  console.log(css.substring(idx, idx + 400));
}

console.log('=== Step 2: Update main.html hero headline wrapper padding ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');
mainHtml = mainHtml.replace(
  '<!-- The Monumental Typographic Headline -->\n    <div class="py-10 lg:py-16 select-none">',
  '<!-- The Monumental Typographic Headline -->\n    <div class="py-4 lg:py-6 select-none">'
);
fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('Updated main.html hero headline padding.');

console.log('=== Step 3: Update js/style.js initWordByWordHeadings ===');
let js = fs.readFileSync('js/style.js', 'utf8');

const oldWordByWord = `      let splitHtml = "";
      Array.from(heading.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const words = node.textContent.split(/\\s+/).filter(Boolean);
          words.forEach((word) => {
            splitHtml += \`<span class="split-mask"><span class="split-word">\${word}</span></span> \`;
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const classes = node.className || "";
          const words = node.textContent.split(/\\s+/).filter(Boolean);
          words.forEach((word) => {
            splitHtml += \`<span class="split-mask"><span class="split-word \${classes}">\${word}</span></span> \`;
          });
        }
      });`;

const newWordByWord = `      let splitHtml = "";
      Array.from(heading.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const words = node.textContent.split(/\\s+/).filter(Boolean);
          words.forEach((word) => {
            splitHtml += \`<span class="split-mask"><span class="split-word">\${word}</span></span> \`;
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const classes = node.className || "";
          const isMonumentLine = classes.includes("monument-line");
          if (isMonumentLine) {
            splitHtml += \`<span class="\${classes}">\`;
            const rawInner = node.innerHTML.trim();
            const wordTokens = rawInner.split(/\\s+/).filter(Boolean);
            wordTokens.forEach((token) => {
              splitHtml += \`<span class="split-mask"><span class="split-word">\${token}</span></span> \`;
            });
            splitHtml += \`</span>\`;
          } else {
            const words = node.textContent.split(/\\s+/).filter(Boolean);
            words.forEach((word) => {
              splitHtml += \`<span class="split-mask"><span class="split-word \${classes}">\${word}</span></span> \`;
            });
          }
        }
      });`;

if (js.includes(oldWordByWord)) {
  js = js.replace(oldWordByWord, newWordByWord);
  fs.writeFileSync('js/style.js', js, 'utf8');
  console.log('Updated initWordByWordHeadings in js/style.js');
} else {
  console.warn('oldWordByWord not found in js/style.js');
}
