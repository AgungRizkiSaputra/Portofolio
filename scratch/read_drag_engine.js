const fs = require('fs');
const c = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/scratch/update_js_engine.js', 'utf8');
const dragIdx = c.indexOf('initDraggableStack');
if (dragIdx >= 0) {
  console.log(c.slice(dragIdx, dragIdx + 1500));
} else {
  console.log('initDraggableStack not found, search draggable:');
  const dIdx = c.indexOf('draggable');
  console.log(c.slice(dIdx, dIdx + 1500));
}
