const fs = require('fs');

// Let's test how applyLanguage translates elements when titles are split or before/after split
const js = fs.readFileSync('js/style.js', 'utf8');

console.log('Testing word splitting logic...');

// Suppose we have an element with innerHTML:
// 'Featured <span class="text-[#9f1239]">Projects.</span>'
// Or in Indonesian:
// 'Proyek <span class="text-[#9f1239]">Unggulan.</span>'

// If we do word splitting in JavaScript:
// We can take the text content or childNodes of the heading.
// For each childNode:
// - If it's a text node: split by spaces, wrap each word in <span class="title-word-mask"><span class="title-word">word</span></span>
// - If it's an element node (like <span class="text-[#9f1239]">Projects.</span>):
//   split its text content by spaces, wrap each word in <span class="title-word-mask"><span class="title-word text-[#9f1239]">word</span></span>
// This preserves all classes, styling, and text!

console.log('Testing structure simulation...');
const rawHTML = 'Featured <span class="text-[#9f1239]">Projects.</span>';
console.log('Original:', rawHTML);
