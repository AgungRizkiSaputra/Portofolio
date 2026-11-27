const fs = require('fs');

console.log('=== Step 1: Update main.html Hero Headline and Action Buttons ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');

// Replace H1 in main.html
const oldH1Regex = /<div class="py-[^"]* select-none">\s*<h1[\s\S]*?<\/h1>\s*<\/div>/i;

const newH1Html = `<div class="hero-headline-wrap py-5 lg:py-7 select-none">
      <h1 class="monument-headline" aria-label="Agung Rizki Saputra">
        <span class="monument-line">
          <span class="split-mask"><span class="split-word">AGUNG</span></span>
          <span class="split-mask"><span class="split-word">RIZKI</span></span>
        </span>
        <span class="monument-line">
          <span class="split-mask"><span class="split-word">SAPUTRA</span></span><span class="monument-dot text-[#9f1239]">.</span>
        </span>
      </h1>
    </div>`;

if (oldH1Regex.test(mainHtml)) {
  mainHtml = mainHtml.replace(oldH1Regex, newH1Html);
  console.log('Replaced H1 with clean word-split markup in main.html');
} else {
  console.error('Could not match oldH1Regex in main.html');
  process.exit(1);
}

// Elevate action buttons in main.html from rounded-sm to luxury rounded-full
const oldButtons = `<div class="flex flex-wrap items-center gap-4 mb-10">
          <a href="#work"
            class="bg-white hover:bg-[#e4e4e7] text-black font-mono text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm transition-colors duration-200 flex items-center gap-2"
            data-magnetic>
            <span>Explore Featured Works</span>
            <i class="fas fa-arrow-down text-xs"></i>
          </a>
          <a href="https://drive.google.com/file/d/1EiYzSRCTmEtfHWWNj8dNcFuiRE2CDEbF/view?usp=sharing" target="_blank"
            rel="noopener noreferrer"
            class="bg-[#121216] hover:bg-[#1a1a22] text-white border border-[#2a2a34] font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors duration-200 flex items-center gap-2"
            data-magnetic>
            <i class="fas fa-file-pdf text-[#9f1239]"></i>
            <span>Download Curriculum Vitae</span>
          </a>
          <a href="all-projects.html"
            class="bg-[#121216] hover:bg-[#1a1a22] text-[#a1a1aa] hover:text-white border border-[#2a2a34] font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors duration-200">
            <span>Archive (16)</span>
          </a>
        </div>`;

const newButtons = `<div class="flex flex-wrap items-center gap-3.5 mb-10">
          <a href="#work"
            class="bg-white hover:bg-[#e4e4e7] text-black font-mono text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex items-center gap-2"
            data-magnetic>
            <span>Explore Featured Works</span>
            <i class="fas fa-arrow-down text-xs"></i>
          </a>
          <a href="https://drive.google.com/file/d/1EiYzSRCTmEtfHWWNj8dNcFuiRE2CDEbF/view?usp=sharing" target="_blank"
            rel="noopener noreferrer"
            class="bg-[#121216] hover:bg-[#1a1a24] text-white border border-[#2a2a36] hover:border-[#9f1239] font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
            data-magnetic>
            <i class="fas fa-file-pdf text-[#9f1239]"></i>
            <span>Download Curriculum Vitae</span>
          </a>
          <a href="all-projects.html"
            class="bg-[#121216] hover:bg-[#1a1a24] text-[#a1a1aa] hover:text-white border border-[#2a2a36] hover:border-white/40 font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5">
            <span>Archive (16)</span>
          </a>
        </div>`;

if (mainHtml.includes(oldButtons)) {
  mainHtml = mainHtml.replace(oldButtons, newButtons);
  console.log('Elevated hero action buttons to luxury rounded-full pills in main.html');
}

fs.writeFileSync('main.html', mainHtml, 'utf8');

console.log('=== Step 2: Update css/style.css monument-headline styling ===');
let css = fs.readFileSync('css/style.css', 'utf8');

const oldCssMonumentRegex = /\.monument-headline\s*\{[\s\S]*?\.monument-headline:hover\s*\.monument-line:last-child\s*\{[\s\S]*?\}/i;

const newCssMonument = `.hero-headline-wrap {
  position: relative;
  overflow: visible;
}

.monument-headline {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: clamp(2.4rem, 5.6vw, 4.6rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
  gap: 0.06em;
  margin: 0;
  color: #ffffff;
  user-select: none;
}

.monument-headline .monument-line {
  display: inline-flex;
  align-items: baseline;
  gap: 0.28em;
  white-space: nowrap;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.3s ease;
}

.monument-headline:hover .monument-line:first-child {
  transform: translateX(6px);
}

.monument-headline:hover .monument-line:last-child {
  transform: translateX(12px);
}

.monument-dot {
  display: inline-block;
  color: #9f1239;
  font-weight: 900;
  transition: transform 0.3s ease, color 0.3s ease;
}

.monument-headline:hover .monument-dot {
  color: #fda4af;
  transform: scale(1.2);
}`;

if (oldCssMonumentRegex.test(css)) {
  css = css.replace(oldCssMonumentRegex, newCssMonument);
  fs.writeFileSync('css/style.css', css, 'utf8');
  console.log('Updated monument-headline in css/style.css with luxury styling.');
} else {
  console.warn('Could not match oldCssMonumentRegex in css/style.css');
}

console.log('=== Step 3: Update js/style.js initWordByWordHeadings ===');
let js = fs.readFileSync('js/style.js', 'utf8');

const oldWordFuncStart = js.indexOf('// 2. Word-by-Word ScrollTrigger Typography Reveal Engine');
const oldWordFuncEnd = js.indexOf('// 3. Elements Entering One-by-One Staggered Motion Engine', oldWordFuncStart);

if (oldWordFuncStart === -1 || oldWordFuncEnd === -1) {
  console.error('Could not locate Word-by-Word section in js/style.js');
  process.exit(1);
}

const newWordFunc = `// 2. Word-by-Word ScrollTrigger Typography Reveal Engine
  const initWordByWordHeadings = () => {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || reducedMotionQuery.matches) return;

    // Animate hero monument headline words directly on page load
    const heroWords = document.querySelectorAll(".monument-headline .split-word");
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
    }

    // Process all other section headings safely with textContent (never innerHTML regex)
    const headings = document.querySelectorAll("[data-scroll-heading]:not(.monument-headline)");
    headings.forEach((heading) => {
      if (!heading.dataset.cleanHtml) {
        heading.dataset.cleanHtml = heading.innerHTML;
      } else {
        heading.innerHTML = heading.dataset.cleanHtml;
      }

      let splitHtml = "";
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
      });

      if (splitHtml.trim()) {
        heading.innerHTML = splitHtml.trim();
        const words = heading.querySelectorAll(".split-word");
        if (words.length > 0) {
          gsap.to(words, {
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              toggleActions: "play none none none"
            },
            y: "0%",
            opacity: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: "power4.out"
          });
        }
      }
    });
  };

  initWordByWordHeadings();

  // Re-split and refresh animations whenever user toggles language
  document.addEventListener("portfolio-language-change", () => {
    document.querySelectorAll("[data-scroll-heading]:not(.monument-headline)").forEach((h) => {
      delete h.dataset.cleanHtml;
    });
    setTimeout(() => {
      initWordByWordHeadings();
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 20);
  });\n\n  `;

js = js.substring(0, oldWordFuncStart) + newWordFunc + js.substring(oldWordFuncEnd);
fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Updated initWordByWordHeadings in js/style.js successfully.');
