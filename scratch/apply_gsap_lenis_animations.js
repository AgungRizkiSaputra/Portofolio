const fs = require('fs');

console.log('=== Step 1: Add data-scroll-heading to headings in main.html and all-projects.html ===');
let mainHtml = fs.readFileSync('main.html', 'utf8');

// 1. Hero headline
mainHtml = mainHtml.replace(
  '<h1 class="monument-headline tracking-tighter" aria-label="Agung Rizki Saputra">',
  '<h1 class="monument-headline tracking-tighter" aria-label="Agung Rizki Saputra" data-scroll-heading>'
);

// 2. Featured Projects h2
mainHtml = mainHtml.replace(
  '<h2 class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Featured <span class="text-[#9f1239]">Projects.</span>\n        </h2>',
  '<h2 data-scroll-heading class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Featured <span class="text-[#9f1239]">Projects.</span>\n        </h2>'
);

// 3. Aesthetic Poise Meets h2
mainHtml = mainHtml.replace(
  '<h2\n          class="text-3xl sm:text-5xl font-extrabold font-[\'Space_Grotesk\'] text-white tracking-tight uppercase leading-tight mb-8">\n          Aesthetic Poise Meets <span class="text-[#9f1239]">Defensive Engineering.</span>\n        </h2>',
  '<h2 data-scroll-heading\n          class="text-3xl sm:text-5xl font-extrabold font-[\'Space_Grotesk\'] text-white tracking-tight uppercase leading-tight mb-8">\n          Aesthetic Poise Meets <span class="text-[#9f1239]">Defensive Engineering.</span>\n        </h2>'
);

// 4. Technology Stack h2
mainHtml = mainHtml.replace(
  '<h2 class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Technology <span class="text-[#9f1239]">Stack.</span>\n        </h2>',
  '<h2 data-scroll-heading class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Technology <span class="text-[#9f1239]">Stack.</span>\n        </h2>'
);

// 5. Career Trajectory h2
mainHtml = mainHtml.replace(
  '<h2 class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Career <span class="text-[#9f1239]">Trajectory.</span>\n        </h2>',
  '<h2 data-scroll-heading class="text-4xl sm:text-6xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase">\n          Career <span class="text-[#9f1239]">Trajectory.</span>\n        </h2>'
);

// 6. Contact h2
mainHtml = mainHtml.replace(
  '<h2\n        class="text-4xl sm:text-7xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase leading-none mb-8 text-center">\n        Let\'s Build Something <span class="text-[#9f1239]">Exceptional.</span>\n      </h2>',
  '<h2 data-scroll-heading\n        class="text-4xl sm:text-7xl font-extrabold font-[\'Space_Grotesk\'] tracking-tight text-white uppercase leading-none mb-8 text-center">\n        Let\'s Build Something <span class="text-[#9f1239]">Exceptional.</span>\n      </h2>'
);

fs.writeFileSync('main.html', mainHtml, 'utf8');
console.log('main.html updated with data-scroll-heading.');

let apHtml = fs.readFileSync('all-projects.html', 'utf8');
apHtml = apHtml.replace(
  '<h1\n            class="font-[\'Space_Grotesk\'] text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight uppercase">\n            All <span class="text-[#9f1239]">Projects.</span>\n          </h1>',
  '<h1 data-scroll-heading\n            class="font-[\'Space_Grotesk\'] text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight uppercase">\n            All <span class="text-[#9f1239]">Projects.</span>\n          </h1>'
);
fs.writeFileSync('all-projects.html', apHtml, 'utf8');
console.log('all-projects.html updated with data-scroll-heading.');

console.log('=== Step 2: Add CSS rules to css/style.css ===');
let css = fs.readFileSync('css/style.css', 'utf8');

const splitCss = `\n/* --------------------------------------------------------------------------
   Word-by-Word ScrollTrigger Typography Masks & Reveals
   -------------------------------------------------------------------------- */
.split-mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  line-height: 1.15;
  padding-bottom: 0.1em;
  margin-bottom: -0.1em;
}

.split-word {
  display: inline-block;
  will-change: transform, opacity;
  transform: translateY(115%);
  opacity: 0;
}
`;

if (!css.includes('.split-mask')) {
  css += splitCss;
  fs.writeFileSync('css/style.css', css, 'utf8');
  console.log('Added .split-mask rules to css/style.css');
}

console.log('=== Step 3: Upgrade Lenis & GSAP ScrollTrigger Motion in js/style.js ===');
let js = fs.readFileSync('js/style.js', 'utf8');

// Replace section 11 in js/style.js
const sec11Start = js.indexOf('// 11. Lenis Smooth Scroll & GSAP ScrollTrigger Motion Engine');
const sec12Start = js.indexOf('// 12. 3D Card Arc Carousel & Curved Track Controller', sec11Start);

if (sec11Start === -1 || sec12Start === -1) {
  console.error('Could not locate Section 11 boundary in js/style.js');
  process.exit(1);
}

const newSection11 = `// 11. Lenis Smooth Scroll & GSAP ScrollTrigger Motion Engine
// ----------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. Initialize Lenis Smooth Scrolling with Premium Momentum Damping
  let lenisInstance = null;
  if (typeof Lenis !== "undefined" && !reducedMotionQuery.matches) {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.8,
    });

    window.portfolioLenis = lenisInstance;

    // Direct synchronization between Lenis and GSAP ScrollTrigger
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      lenisInstance.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Lenis Smooth Navigation Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#" && targetId.startsWith("#")) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenisInstance.scrollTo(targetEl, { offset: -70, duration: 1.4 });
          }
        }
      });
    });
  }

  // 2. Word-by-Word ScrollTrigger Typography Reveal Engine
  const initWordByWordHeadings = () => {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || reducedMotionQuery.matches) return;

    const headings = document.querySelectorAll("[data-scroll-heading]");
    headings.forEach((heading) => {
      // Preserve clean HTML for language re-translation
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
          const isHero = heading.closest("#home");
          if (isHero) {
            gsap.to(words, {
              y: "0%",
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power4.out",
              delay: 0.15
            });
          } else {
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
      }
    });
  };

  initWordByWordHeadings();

  // Re-split and refresh animations whenever user toggles language
  document.addEventListener("portfolio-language-change", () => {
    document.querySelectorAll("[data-scroll-heading]").forEach((h) => {
      delete h.dataset.cleanHtml;
    });
    setTimeout(() => {
      initWordByWordHeadings();
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 20);
  });

  // 3. Elements Entering One-by-One Staggered Motion Engine
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotionQuery.matches) {
    // A. Section Editorial Badges Micro-Entrance
    gsap.utils.toArray(".editorial-badge").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 18,
        duration: 0.6,
        ease: "power2.out"
      });
    });

    // B. Hero Section Elements Sequenced Entrance on Load
    const homeSection = document.getElementById("home");
    if (homeSection) {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      const telemetryBar = homeSection.querySelector(".border-b.border-\\\\[\\\\#22222a\\\\]");
      const heroBio = homeSection.querySelector(".max-w-2xl");
      const heroActions = homeSection.querySelectorAll(".flex.flex-wrap.items-center.gap-4 a");
      const metricsBoxes = homeSection.querySelectorAll(".grid.grid-cols-3 > div");
      const heroPhoto = homeSection.querySelector(".sculpted-portrait-stage, .sculpted-portrait-wrapper");

      if (telemetryBar) heroTl.from(telemetryBar, { y: -16, opacity: 0, duration: 0.7 }, 0.05);
      if (heroPhoto) heroTl.from(heroPhoto, { scale: 0.94, opacity: 0, duration: 0.9 }, 0.15);
      if (heroBio) heroTl.from(heroBio, { y: 22, opacity: 0, duration: 0.75 }, 0.3);
      if (heroActions.length > 0) heroTl.from(heroActions, { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.45);
      if (metricsBoxes.length > 0) heroTl.from(metricsBoxes, { y: 24, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.55);
    }

    // C. Featured Works Carousel Stage & Controls Stagger
    const arcStageEl = document.getElementById("arcCarouselStage");
    if (arcStageEl) {
      gsap.from(arcStageEl, {
        scrollTrigger: {
          trigger: arcStageEl,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        scale: 0.97,
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out"
      });

      const workControls = document.querySelectorAll("#arcPrevBtn, #arcNextBtn, #arcIndicators, #work .pl-3.sm\\\\:pl-4");
      if (workControls.length > 0) {
        gsap.from(workControls, {
          scrollTrigger: {
            trigger: arcStageEl,
            start: "top 78%",
            toggleActions: "play none none none"
          },
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }

    // D. About Section: Sculpted Portrait & Architectural Pillars Stagger
    const aboutPhotoStage = document.getElementById("aboutPhotoStage");
    if (aboutPhotoStage) {
      gsap.from(aboutPhotoStage, {
        scrollTrigger: {
          trigger: aboutPhotoStage,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: -35,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out"
      });
    }

    const aboutParagraphs = document.querySelectorAll("#about .space-y-6 p");
    if (aboutParagraphs.length > 0) {
      gsap.from(aboutParagraphs, {
        scrollTrigger: {
          trigger: "#about .space-y-6",
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out"
      });
    }

    const pillarCards = document.querySelectorAll("#about .grid.grid-cols-1.sm\\\\:grid-cols-3 > div");
    if (pillarCards.length > 0) {
      gsap.from(pillarCards, {
        scrollTrigger: {
          trigger: pillarCards[0],
          start: "top 88%",
          toggleActions: "play none none none"
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out"
      });
    }

    // E. Technology Stack: 26 Interactive Tokens Cascading Entrance
    const stackArena = document.getElementById("stackArena");
    const stackTokens = document.querySelectorAll("#stackArena .draggable-stack-token");
    if (stackArena && stackTokens.length > 0) {
      gsap.from(stackTokens, {
        scrollTrigger: {
          trigger: stackArena,
          start: "top 82%",
          toggleActions: "play none none none"
        },
        scale: 0.85,
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.035,
        ease: "back.out(1.4)"
      });
    }

    // F. Career Trajectory: Split Roles & Education Rows Stagger
    const workRoles = document.querySelectorAll("#experience .mb-20 .divide-y > div");
    if (workRoles.length > 0) {
      gsap.from(workRoles, {
        scrollTrigger: {
          trigger: workRoles[0],
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: -30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out"
      });
    }

    const eduRoles = document.querySelectorAll("#experience .divide-y > div.border-l-2");
    if (eduRoles.length > 0) {
      gsap.from(eduRoles, {
        scrollTrigger: {
          trigger: eduRoles[0],
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out"
      });
    }

    // G. Contact Section: Card & Action Channels Stagger
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const contactCard = contactSection.querySelector(".p-8.bg-\\\\[\\\\#121216\\\\]");
      const contactSubtitle = contactSection.querySelector("p.text-lg");
      const contactChannels = contactSection.querySelectorAll(".grid.grid-cols-1.sm\\\\:grid-cols-3 a");

      if (contactSubtitle) {
        gsap.from(contactSubtitle, {
          scrollTrigger: {
            trigger: contactSubtitle,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out"
        });
      }

      if (contactCard) {
        gsap.from(contactCard, {
          scrollTrigger: {
            trigger: contactCard,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 35,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out"
        });
      }

      if (contactChannels.length > 0) {
        gsap.from(contactChannels, {
          scrollTrigger: {
            trigger: contactChannels[0],
            start: "top 88%",
            toggleActions: "play none none none"
          },
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }

    // H. All Projects Archive: Filter Buttons & 16 Project Cards Cascading Grid Reveal
    const filterButtons = document.querySelectorAll(".filter-btn");
    if (filterButtons.length > 0) {
      gsap.from(filterButtons, {
        scrollTrigger: {
          trigger: filterButtons[0],
          start: "top 90%",
          toggleActions: "play none none none"
        },
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out"
      });
    }

    const archiveCards = document.querySelectorAll(".archive-project-card");
    if (archiveCards.length > 0) {
      gsap.from(archiveCards, {
        scrollTrigger: {
          trigger: "#archiveProjectsContainer",
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 45,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out"
      });
    }
  }
});

`;

js = js.substring(0, sec11Start) + newSection11 + js.substring(sec12Start);
fs.writeFileSync('js/style.js', js, 'utf8');
console.log('js/style.js updated successfully with Section 11 animations.');
