const fs = require('fs');

console.log('Testing new monument-headline styling and HTML structure...');

const testHtml = `<div class="hero-headline-wrap py-4 lg:py-6 select-none">
      <h1 class="monument-headline" aria-label="Agung Rizki Saputra">
        <span class="monument-line">
          <span class="split-mask"><span class="split-word">AGUNG</span></span>
          <span class="split-mask"><span class="split-word">RIZKI</span></span>
        </span>
        <span class="monument-line">
          <span class="split-mask"><span class="split-word">SAPUTRA<span class="monument-dot text-[#9f1239]">.</span></span></span>
        </span>
      </h1>
    </div>`;

console.log('HTML structure:\n', testHtml);
