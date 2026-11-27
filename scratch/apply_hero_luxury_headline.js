const fs = require('fs');

console.log('=== Step 1: Update main.html H1 Markup ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');

const targetH1Regex = /<div class="hero-headline-wrap[\s\S]*?<\/div>/i;

const newH1Markup = `<div class="hero-headline-wrap py-4 lg:py-6 select-none">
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

if (targetH1Regex.test(mainHtml)) {
  mainHtml = mainHtml.replace(targetH1Regex, newH1Markup);
  fs.writeFileSync('main.html', mainHtml, 'utf8');
  console.log('main.html updated with seamless attached dot and clean structure.');
} else {
  console.error('Could not match targetH1Regex in main.html');
  process.exit(1);
}

console.log('=== Step 2: Update css/style.css with Luxury Dual-Line Hover & Sizing ===');
let css = fs.readFileSync('css/style.css', 'utf8');

const oldCssRegex = /\.hero-headline-wrap\s*\{[\s\S]*?\.monument-headline:hover\s*\.monument-dot\s*\{[\s\S]*?\}/i;

const newCssRules = `.hero-headline-wrap {
  position: relative;
  overflow: visible;
}

.monument-headline {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: clamp(3rem, 7.2vw, 5.8rem);
  font-weight: 800;
  line-height: 0.94;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
  gap: 0.05em;
  margin: 0;
  color: #ffffff;
  user-select: none;
}

.monument-headline .monument-line {
  display: inline-flex;
  align-items: baseline;
  gap: 0.28em;
  white-space: nowrap;
  color: #ffffff;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.35s ease,
              opacity 0.35s ease,
              text-shadow 0.35s ease;
}

.monument-headline .monument-line .split-word {
  color: inherit !important;
  transition: color 0.35s ease;
}

/* Independent interactive per-line burgundy shift */
.monument-headline .monument-line:hover {
  color: #9f1239 !important;
  transform: translateX(12px);
  text-shadow: 0 0 45px rgba(159, 18, 57, 0.45);
}

.monument-headline .monument-line:hover .monument-dot {
  color: #fda4af;
  transform: scale(1.15);
}

/* Luxury Focus Shift: Subtle dimming of the non-hovered line */
.monument-headline:hover .monument-line:not(:hover) {
  opacity: 0.4;
  transform: translateX(0);
}

.monument-dot {
  display: inline-block;
  color: #9f1239;
  font-weight: 900;
  transition: transform 0.35s ease, color 0.35s ease;
  margin-left: 0.02em;
}`;

if (oldCssRegex.test(css)) {
  css = css.replace(oldCssRegex, newCssRules);
  fs.writeFileSync('css/style.css', css, 'utf8');
  console.log('css/style.css updated with luxury monument-headline styles.');
} else {
  console.error('Could not match oldCssRegex in css/style.css');
  process.exit(1);
}

console.log('=== Step 3: Update js/style.js Hero Animation Timing ===');
let js = fs.readFileSync('js/style.js', 'utf8');

const oldHeroAnim = `    const heroWords = document.querySelectorAll(".monument-headline .split-word");
    const heroDot = document.querySelector(".monument-headline .monument-dot");
    if (heroWords.length > 0) {
      gsap.to(heroWords, {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.15
      });
      if (heroDot) {
        gsap.fromTo(heroDot, 
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", delay: 0.45 }
        );
      }
    }`;

const newHeroAnim = `    const heroWords = document.querySelectorAll(".monument-headline .split-word");
    if (heroWords.length > 0) {
      gsap.to(heroWords, {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.15
      });
    }`;

if (js.includes(oldHeroAnim)) {
  js = js.replace(oldHeroAnim, newHeroAnim);
  fs.writeFileSync('js/style.js', js, 'utf8');
  console.log('Updated heroWords animation in js/style.js.');
}

console.log('All updates applied.');
