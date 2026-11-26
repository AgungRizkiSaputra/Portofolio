const fs = require('fs');

console.log('=== APPLYING PERFECT HARMONIOUS RESTORATION & 4-POINT FIXES ===');

// ============================================================================
// 1. UPDATE css/style.css
// ============================================================================
let css = fs.readFileSync('css/style.css', 'utf8');

// Ensure draggable token & shapes CSS exists
const tokenAndShapesCSS = `
/* ==========================================================================
   INTERACTIVE DRAGGABLE TECHNOLOGY STACK TOKENS (ITEM 3)
   Bespoke Architectural Silhouettes • Varied Geometries • Solid Noir
   ========================================================================== */
.stack-drag-arena {
  position: relative;
  min-height: 620px;
  background-color: #0c0c10;
  border: 1px solid #22222a;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.draggable-stack-token {
  position: absolute !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.65rem !important;
  padding: 0.65rem 1.25rem !important;
  background-color: #121218 !important;
  border: 1px solid #262634 !important;
  color: #ffffff !important;
  font-family: var(--font-mono) !important;
  font-size: 0.8rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.05em !important;
  text-transform: uppercase !important;
  cursor: grab !important;
  touch-action: none !important;
  user-select: none !important;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.7) !important;
  transition: border-color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease !important;
  white-space: nowrap !important;
}

.draggable-stack-token:hover {
  border-color: #2563eb !important;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.9) !important;
  z-index: 100 !important;
}

.draggable-stack-token.is-dragging {
  cursor: grabbing !important;
  border-color: #ffffff !important;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.98) !important;
  z-index: 9999 !important;
}

/* Diverse Geometric Silhouettes */
.stack-shape-hex {
  clip-path: polygon(18% 0%, 82% 0%, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0% 82%, 0% 18%) !important;
  padding: 0.75rem 1.35rem !important;
  background-color: #14141c !important;
  border: 1px solid #2e2e40 !important;
}

.stack-shape-circle {
  border-radius: 9999px !important;
  width: 4.6rem !important;
  height: 4.6rem !important;
  padding: 0 !important;
  flex-direction: column !important;
  gap: 0.25rem !important;
  background-color: #121218 !important;
  border: 1px solid #282838 !important;
}
.stack-shape-circle span {
  font-size: 0.65rem !important;
  line-height: 1 !important;
}

.stack-shape-pill {
  border-radius: 9999px !important;
  padding: 0.6rem 1.35rem !important;
  background-color: #13131a !important;
  border: 1px solid #2a2a3c !important;
}

.stack-shape-tile {
  border-top-left-radius: 1.1rem !important;
  border-bottom-right-radius: 1.1rem !important;
  border-top-right-radius: 2px !important;
  border-bottom-left-radius: 2px !important;
  border-left: 2px solid #2563eb !important;
  padding: 0.65rem 1.1rem !important;
  background-color: #15151e !important;
  border-top: 1px solid #262634 !important;
  border-right: 1px solid #262634 !important;
  border-bottom: 1px solid #262634 !important;
}

.stack-shape-chamfer {
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px)) !important;
  padding: 0.7rem 1.25rem !important;
  background-color: #121217 !important;
  border: 1px solid #282838 !important;
}

.stack-shape-square {
  width: 4.3rem !important;
  height: 4.3rem !important;
  padding: 0 !important;
  flex-direction: column !important;
  gap: 0.3rem !important;
  border-radius: 3px !important;
  background-color: #111116 !important;
  border: 1px solid #2c2c3e !important;
}
.stack-shape-square span {
  font-size: 0.65rem !important;
  line-height: 1 !important;
}
`;

// Remove duplicate token rules if any
css = css.replace(/\/\* =+\s*INTERACTIVE DRAGGABLE TECHNOLOGY STACK TOKENS[\s\S]*?\.stack-shape-square span\s*\{[\s\S]*?\}\s*/g, '');
css += tokenAndShapesCSS;

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('css/style.css: Token & shape rules installed.');

// ============================================================================
// 2. UPDATE main.html: DIVERSE SHAPES TOKENS IN #stackArena
// ============================================================================
let mainHtml = fs.readFileSync('main.html', 'utf8');

const diverseTokensMarkup = `      <!-- 26 Draggable Tech Stack Tokens with Diverse Geometric Silhouettes -->
      <div class="draggable-stack-token stack-shape-hex" data-tech="html5">
        <i class="devicon-html5-plain colored text-xl"></i>
        <span>HTML5</span>
      </div>
      <div class="draggable-stack-token stack-shape-circle" data-tech="css3">
        <i class="devicon-css3-plain colored text-2xl"></i>
        <span>CSS3</span>
      </div>
      <div class="draggable-stack-token stack-shape-pill" data-tech="javascript">
        <i class="devicon-javascript-plain colored text-lg"></i>
        <span>JavaScript</span>
      </div>
      <div class="draggable-stack-token stack-shape-tile" data-tech="typescript">
        <i class="devicon-typescript-plain colored text-xl"></i>
        <span>TypeScript</span>
      </div>
      <div class="draggable-stack-token stack-shape-chamfer" data-tech="react">
        <i class="devicon-react-original colored text-xl"></i>
        <span>React</span>
      </div>
      <div class="draggable-stack-token stack-shape-square" data-tech="nextjs">
        <i class="devicon-nextjs-plain text-2xl text-white"></i>
        <span>Next.js</span>
      </div>
      <div class="draggable-stack-token stack-shape-pill" data-tech="tailwindcss">
        <i class="devicon-tailwindcss-plain colored text-lg"></i>
        <span>Tailwind</span>
      </div>
      <div class="draggable-stack-token stack-shape-hex" data-tech="bootstrap">
        <i class="devicon-bootstrap-plain colored text-xl"></i>
        <span>Bootstrap</span>
      </div>
      <div class="draggable-stack-token stack-shape-circle" data-tech="flutter">
        <i class="devicon-flutter-plain colored text-2xl"></i>
        <span>Flutter</span>
      </div>
      <div class="draggable-stack-token stack-shape-tile" data-tech="dart">
        <i class="devicon-dart-plain colored text-xl"></i>
        <span>Dart</span>
      </div>
      <div class="draggable-stack-token stack-shape-chamfer" data-tech="react-native">
        <i class="devicon-react-original colored text-xl"></i>
        <span>React Native</span>
      </div>
      <div class="draggable-stack-token stack-shape-square" data-tech="expo">
        <i class="fas fa-mobile-screen text-2xl text-[#00f0ff]"></i>
        <span>Expo</span>
      </div>
      <div class="draggable-stack-token stack-shape-pill" data-tech="php">
        <i class="devicon-php-plain colored text-lg"></i>
        <span>PHP</span>
      </div>
      <div class="draggable-stack-token stack-shape-hex" data-tech="laravel">
        <i class="devicon-laravel-plain colored text-xl"></i>
        <span>Laravel</span>
      </div>
      <div class="draggable-stack-token stack-shape-circle" data-tech="nodejs">
        <i class="devicon-nodejs-plain colored text-2xl"></i>
        <span>Node.js</span>
      </div>
      <div class="draggable-stack-token stack-shape-tile" data-tech="mysql">
        <i class="devicon-mysql-plain colored text-xl"></i>
        <span>MySQL</span>
      </div>
      <div class="draggable-stack-token stack-shape-chamfer" data-tech="postgresql">
        <i class="devicon-postgresql-plain colored text-xl"></i>
        <span>PostgreSQL</span>
      </div>
      <div class="draggable-stack-token stack-shape-square" data-tech="supabase">
        <i class="devicon-supabase-plain colored text-2xl"></i>
        <span>Supabase</span>
      </div>
      <div class="draggable-stack-token stack-shape-pill" data-tech="figma">
        <i class="devicon-figma-plain colored text-lg"></i>
        <span>Figma</span>
      </div>
      <div class="draggable-stack-token stack-shape-hex" data-tech="git">
        <i class="devicon-git-plain colored text-xl"></i>
        <span>Git</span>
      </div>
      <div class="draggable-stack-token stack-shape-circle" data-tech="github">
        <i class="devicon-github-original text-2xl text-white"></i>
        <span>GitHub</span>
      </div>
      <div class="draggable-stack-token stack-shape-tile" data-tech="docker">
        <i class="devicon-docker-plain colored text-xl"></i>
        <span>Docker</span>
      </div>
      <div class="draggable-stack-token stack-shape-chamfer" data-tech="linux">
        <i class="devicon-linux-plain text-xl text-[#fcc624]"></i>
        <span>Linux</span>
      </div>
      <div class="draggable-stack-token stack-shape-square" data-tech="burpsuite">
        <i class="fas fa-shield-halved text-2xl text-[#ef4444]"></i>
        <span>Burp Suite</span>
      </div>
      <div class="draggable-stack-token stack-shape-hex" data-tech="owasp">
        <i class="fas fa-lock text-xl text-[#10b981]"></i>
        <span>OWASP Top 10</span>
      </div>
      <div class="draggable-stack-token stack-shape-pill" data-tech="python">
        <i class="devicon-python-plain colored text-lg"></i>
        <span>Python</span>
      </div>`;

// Replace the old token list in stackArena
const arenaTokensRegex = /<!-- \d+ Draggable Tech Stack Tokens[\s\S]*?(?=<\/div>\s*<\/section>)/;
if (arenaTokensRegex.test(mainHtml)) {
  mainHtml = mainHtml.replace(arenaTokensRegex, diverseTokensMarkup + '\n\n    </div>\n  ');
  console.log('main.html: Tokens updated with diverse shapes.');
} else {
  console.log('main.html: arenaTokensRegex did not match directly, searching stackArena...');
  const arenaIdx = mainHtml.indexOf('id="stackArena"');
  if (arenaIdx >= 0) {
    const endDiv = mainHtml.indexOf('</div>\n  </section>', arenaIdx);
    if (endDiv >= 0) {
      const watermarkEnd = mainHtml.indexOf('FREELY MOVABLE TOKENS\n      </div>', arenaIdx) + 36;
      mainHtml = mainHtml.slice(0, watermarkEnd) + '\n\n' + diverseTokensMarkup + '\n    ' + mainHtml.slice(endDiv);
      console.log('main.html: Tokens updated by index.');
    }
  }
}

fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('main.html updated.');
