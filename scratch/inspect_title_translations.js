const fs = require('fs');
const js = fs.readFileSync('js/style.js', 'utf8');

const targets = [
  'Featured',
  'Projects.',
  'Aesthetic Poise Meets',
  'Defensive Engineering.',
  'Technology',
  'Stack.',
  'Career',
  'Trajectory.',
  "Let's Build Something",
  'Exceptional.',
  'All'
];

targets.forEach(t => {
  const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`"${escaped}"\\s*:\\s*"([^"]+)"`);
  const m = js.match(regex);
  console.log(`${t} -> ${m ? m[1] : 'NOT FOUND'}`);
});
