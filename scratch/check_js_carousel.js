const fs = require('fs');
const js = fs.readFileSync('js/style.js', 'utf8');

const sliderIdx = js.indexOf('sliderPrevBtn');
console.log('sliderPrevBtn in js:', sliderIdx);
if (sliderIdx >= 0) {
  console.log(js.slice(sliderIdx - 100, sliderIdx + 1500));
}
