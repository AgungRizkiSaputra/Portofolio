const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');

const targetClasses = [
  'slider-arrow-btn',
  'focus-carousel-viewport',
  'focus-carousel-track',
  'focus-carousel-slide',
  'studio-work-card',
  'work-mockup-frame',
  'work-screen-strip',
  'strip-main',
  'strip-duo',
  'work-meta-body',
  'sculpted-portrait-stage',
  'sculpted-wireframe-contour',
  'sculpted-portrait-wrapper',
  'sculpted-photo-frame',
  'language-switch-studio',
  'lang-btn',
  'micro-audio-meter'
];

targetClasses.forEach(c => {
  console.log('.' + c + ' -> ' + (css.includes('.' + c) ? 'FOUND' : 'MISSING'));
});
