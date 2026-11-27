const fs = require('fs');
const html = fs.readFileSync('all-projects.html', 'utf8');

const articles = html.split('<article');
console.log('Cards found:', articles.length - 1);

articles.slice(1).forEach((art, i) => {
  const titleMatch = art.match(/data-title="([^"]+)"/);
  const githubMatch = art.match(/data-github="([^"]+)"/);
  const liveMatch = art.match(/data-live="([^"]+)"/);
  const liveLabelMatch = art.match(/data-live-label="([^"]+)"/);
  console.log((i+1) + ': ' + (titleMatch ? titleMatch[1] : 'no title') + ' | ' + (githubMatch ? githubMatch[1] : '') + ' | ' + (liveMatch ? liveMatch[1] : '') + ' (' + (liveLabelMatch ? liveLabelMatch[1] : '') + ')');
});
