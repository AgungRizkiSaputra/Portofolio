const fs = require('fs');

const mockups = {
  10: {
    label: "Pockiva savings and finance tracker screens",
    left: "images/projects/mumobile/pockiva/Pockiva2.jpeg",
    right: "images/projects/mumobile/pockiva/Pockiva3.jpeg",
    front: "images/projects/mumobile/pockiva/Pockiva1.jpeg",
    alt: "Pockiva mobile app screen"
  },
  11: {
    label: "Qoro Quran recitation screens",
    left: "images/projects/mumobile/qoro/qoro2.jpeg",
    right: "images/projects/mumobile/qoro/qoro3.jpeg",
    front: "images/projects/mumobile/qoro/qoro1.jpeg",
    alt: "Qoro Quran reading screen"
  },
  12: {
    label: "QurbanQu livestock marketplace screens",
    left: "images/projects/mumobile/qurban/q2.jpg",
    right: "images/projects/mumobile/qurban/q3.jpg",
    front: "images/projects/mumobile/qurban/q1.jpg",
    alt: "QurbanQu sacrificial animal listing"
  },
  13: {
    label: "RPS academic course management screens",
    left: "images/projects/mumobile/rps/rps2.jpg",
    right: "images/projects/mumobile/rps/rps3.jpg",
    front: "images/projects/mumobile/rps/rps1.jpg",
    alt: "RPS academic curriculum screen"
  },
  14: {
    label: "Headline Hub news discovery screens",
    left: "images/projects/mumobile/news/3.png",
    right: "images/projects/mumobile/news/3.png",
    front: "images/projects/mumobile/news/3.png",
    alt: "Headline Hub live news reading screen"
  },
  15: {
    label: "The Global Vote digital voting screens",
    left: "images/projects/mumobile/gv/gv2.jpg",
    right: "images/projects/mumobile/gv/gv3.jpg",
    front: "images/projects/mumobile/gv/gv1.jpg",
    alt: "The Global Vote election ballot screen"
  },
  16: {
    label: "RzResto restaurant reservation screens",
    left: "images/projects/mumobile/rz/rz2.jpg",
    right: "images/projects/mumobile/rz/rz3.jpg",
    front: "images/projects/mumobile/rz/rz1.jpg",
    alt: "RzResto table reservation screen"
  }
};

let html = fs.readFileSync('all-projects.html', 'utf8');

for (let num = 10; num <= 16; num++) {
  const cardComment = `<!-- CARD ${num}:`;
  const m = mockups[num];
  const stageHtml = `
        <div class="project-mockup-stage" role="group" aria-label="${m.label}">
          <div class="project-mockup-window project-mockup-window--left">
            <img src="${m.left}" alt="${m.alt}" loading="lazy" />
          </div>
          <div class="project-mockup-window project-mockup-window--right">
            <img src="${m.right}" alt="${m.alt}" loading="lazy" />
          </div>
          <div class="project-mockup-window project-mockup-window--front">
            <img src="${m.front}" alt="${m.alt}" loading="lazy" />
          </div>
        </div>`;

  const idx = html.indexOf(cardComment);
  if (idx < 0) {
    console.error('Could not find card', num);
    continue;
  }

  // Find the opening <article ...> tag
  const articleStart = html.indexOf('<article', idx);
  const articleEnd = html.indexOf('>', articleStart) + 1;
  const overlayStart = html.indexOf('<div class="project-card-overlay">', articleEnd);

  if (overlayStart > 0 && overlayStart - articleEnd < 150) {
    // Insert before overlay
    const before = html.slice(0, overlayStart);
    const after = html.slice(overlayStart);
    html = before + stageHtml + '\n        ' + after;
    console.log(`Inserted mockup stage for Card ${num}`);
  } else {
    console.log(`Card ${num} might already have something or unexpected layout`);
  }
}

fs.writeFileSync('all-projects.html', html, 'utf8');
console.log('Finished updating all-projects.html');
