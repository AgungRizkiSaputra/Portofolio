const fs = require('fs');

console.log('=== Updating all-projects.html action bars ===');
let html = fs.readFileSync('all-projects.html', 'utf8');

// Find all article blocks
const parts = html.split('<article ');
console.log('Found parts:', parts.length);

const updatedParts = [parts[0]];

for (let i = 1; i < parts.length; i++) {
  let art = parts[i];
  
  // Extract data attributes from button.project-detail-btn
  const btnMatch = art.match(/<button type="button" class="project-detail-btn[^"]*"([\s\S]*?)>/i);
  if (!btnMatch) {
    console.error('Could not find button in card ' + i);
    updatedParts.push(art);
    continue;
  }
  
  const rawAttrs = btnMatch[1];
  
  // Extract individual attributes
  const getAttr = (name) => {
    const m = rawAttrs.match(new RegExp(`${name}="([^"]*)"`, 'i'));
    return m ? m[1] : '';
  };
  
  const title = getAttr('data-title');
  const category = getAttr('data-category');
  const tech = getAttr('data-tech');
  const description = getAttr('data-description');
  const image = getAttr('data-image');
  const mockupLeft = getAttr('data-mockup-left');
  const mockupRight = getAttr('data-mockup-right');
  const mockupType = getAttr('data-mockup-type');
  const github = getAttr('data-github');
  const githubLabel = getAttr('data-github-label') || 'GitHub Repository';
  const live = getAttr('data-live');
  const liveLabel = getAttr('data-live-label') || 'Live Deployed Web';
  const ariaLabel = getAttr('aria-label') || `View ${title} project details`;

  const isFigma = live.includes('figma.com');

  // Build clean button attributes
  let attrs = `\n              data-title="${title}"` +
              `\n              data-category="${category}"` +
              `\n              data-tech="${tech}"` +
              `\n              data-description="${description}"` +
              `\n              data-image="${image}"`;
  
  if (mockupLeft) attrs += `\n              data-mockup-left="${mockupLeft}"`;
  if (mockupRight) attrs += `\n              data-mockup-right="${mockupRight}"`;
  if (mockupType) attrs += `\n              data-mockup-type="${mockupType}"`;
  if (github) attrs += `\n              data-github="${github}"\n              data-github-label="${githubLabel}"`;
  if (live) attrs += `\n              data-live="${live}"\n              data-live-label="${liveLabel}"`;
  attrs += `\n              aria-label="${ariaLabel}"`;

  // Build the user-requested action bar
  let linksHtml = '';
  if (github) {
    linksHtml += `\n              <a href="${github}" target="_blank" rel="noopener noreferrer"\n                class="text-[#71717a] hover:text-white">\n                <i class="fab fa-github"></i> Code\n              </a>`;
  }
  if (live) {
    const liveText = isFigma ? '<i class="fab fa-figma"></i> Figma &rarr;' : 'Live &rarr;';
    linksHtml += `\n              <a href="${live}" target="_blank" rel="noopener noreferrer"\n                class="text-[#9f1239] hover:underline font-bold">\n                ${liveText}\n              </a>`;
  }

  const newActionBar = `<!-- Bottom Action Bar (Inspect Specs on left, Code + Live on right) -->
          <div class="flex items-center justify-between pt-4 border-t border-[#22222a] mt-auto">
            <button type="button"
              class="project-detail-btn project-view-trigger text-xs font-mono font-bold uppercase text-white hover:text-[#9f1239] flex items-center gap-2"${attrs}>
              <span>Inspect Specs</span>
              <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
            </button>
            <div class="flex items-center gap-3 font-mono text-xs">${linksHtml}
            </div>
          </div>`;

  // Replace existing action bar inside art
  // Look for <!-- Bottom Action Bar ... </div>\n        </div>\n      </article>
  const endPattern = /<!-- Bottom Action Bar[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i;
  if (endPattern.test(art)) {
    art = art.replace(endPattern, newActionBar + '\n        </div>');
    console.log(`Card ${i} (${title.slice(0, 25)}) updated successfully`);
  } else {
    // Try matching <div class="flex flex-wrap items-center justify-between gap-3 pt-5...
    const fallbackPattern = /<div class="flex (?:flex-wrap )?items-center justify-between[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i;
    if (fallbackPattern.test(art)) {
      art = art.replace(fallbackPattern, newActionBar + '\n        </div>');
      console.log(`Card ${i} (${title.slice(0, 25)}) updated with fallback`);
    } else {
      console.warn(`Card ${i} (${title.slice(0, 25)}): could not match action bar container`);
    }
  }

  updatedParts.push(art);
}

html = updatedParts.join('<article ');
fs.writeFileSync('all-projects.html', html, 'utf8');
console.log('Successfully written updated all-projects.html');
