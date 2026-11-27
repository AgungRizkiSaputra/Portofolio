const fs = require('fs');
const js = fs.readFileSync('js/style.js', 'utf8');

// Parse line by line to find syntax error
const lines = js.split('\n');
console.log('Total lines:', lines.length);

for (let i = 1; i <= lines.length; i++) {
  const codeSlice = lines.slice(0, i).join('\n');
  try {
    new Function(codeSlice);
  } catch (e) {
    if (e.name === 'SyntaxError' && !e.message.includes('Unexpected end of input') && !e.message.includes('missing }') && !e.message.includes('Unexpected token \';\'')) {
      console.log(`Error detected around line ${i}: ${e.message}`);
      console.log('Line content:', lines[i - 1]);
      console.log('Context:\n', lines.slice(Math.max(0, i - 10), Math.min(lines.length, i + 5)).join('\n'));
      break;
    }
  }
}
