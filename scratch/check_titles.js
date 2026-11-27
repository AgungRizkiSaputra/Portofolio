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
  'All',
  'Featured Projects.',
  'Aesthetic Poise Meets Defensive Engineering.',
  'Technology Stack.',
  'Career Trajectory.',
  "Let's Build Something Exceptional.",
  'All Projects.'
];

targets.forEach(w => {
  const hasKey = js.includes(`"${w}":`);
  console.log(`"${w}": ${hasKey}`);
});
