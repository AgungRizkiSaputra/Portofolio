const fs = require('fs');

function testSplitHeading(rawHtml) {
  // Simulate DOM parsing
  const isLineContainer = rawHtml.includes('monument-line');
  console.log('Testing split on H1 with line container preservation...');
}

const originalH1 = `<span class="monument-line hover:text-[#9f1239] transition-colors duration-300">AGUNG RIZKI</span>
<span class="monument-line text-white hover:text-[#9f1239] transition-colors duration-300">SAPUTRA<span class="text-[#9f1239]">.</span></span>`;

let splitHtml = "";
// simulate splitting
const lines = [
  { text: "AGUNG RIZKI", classes: "monument-line hover:text-[#9f1239] transition-colors duration-300" },
  { text: "SAPUTRA.", classes: "monument-line text-white hover:text-[#9f1239] transition-colors duration-300", accent: true }
];

lines.forEach(l => {
  splitHtml += `<span class="${l.classes}">`;
  const words = l.text.split(/\s+/);
  words.forEach(w => {
    splitHtml += `<span class="split-mask"><span class="split-word">${w}</span></span> `;
  });
  splitHtml += `</span> `;
});

console.log('Generated Output:\n', splitHtml);
