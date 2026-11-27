const fs = require('fs');

// Simulate the split-word logic with DOM-like objects or strings
console.log('Testing split-word function on title HTML...');

function splitWordsInHtml(html) {
  // Parse HTML into segments (outside spans vs inside spans)
  // Example: 'Featured <span class="text-[#9f1239]">Projects.</span>'
  // Or: 'Keseimbangan Estetika Berpadu <span class="text-[#9f1239]">Rekayasa Defensif.</span>'
  
  // Replace text outside and inside tags with word masks
  let result = '';
  const regex = /(<span[^>]*>[\s\S]*?<\/span>)|([^<]+)/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) {
      // It's a span: extract class and inner text
      const spanMatch = match[1].match(/<span([^>]*)>([\s\S]*?)<\/span>/i);
      const attrs = spanMatch[1];
      const innerText = spanMatch[2].trim();
      const words = innerText.split(/\s+/).filter(Boolean);
      words.forEach((w, i) => {
        result += `<span class="split-mask inline-block overflow-hidden align-bottom leading-tight"><span class="split-word inline-block transform-gpu translate-y-[115%] opacity-0"${attrs}>${w}</span></span>`;
        if (i < words.length - 1) result += ' ';
      });
    } else if (match[2]) {
      // Raw text
      const words = match[2].trim().split(/\s+/).filter(Boolean);
      words.forEach((w, i) => {
        result += `<span class="split-mask inline-block overflow-hidden align-bottom leading-tight"><span class="split-word inline-block transform-gpu translate-y-[115%] opacity-0">${w}</span></span>`;
        result += ' ';
      });
    }
  }
  return result.trim();
}

const enTitle = 'Featured <span class="text-[#9f1239]">Projects.</span>';
console.log('EN Split:\n', splitWordsInHtml(enTitle));

const idTitle = 'Keseimbangan Estetika Berpadu <span class="text-[#9f1239]">Rekayasa Defensif.</span>';
console.log('\nID Split:\n', splitWordsInHtml(idTitle));
