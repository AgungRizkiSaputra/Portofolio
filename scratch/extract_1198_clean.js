const fs = require('fs');
const lines = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/.system_generated/logs/transcript.jsonl', 'utf8').trim().split('\n');

lines.forEach(l => {
  const obj = JSON.parse(l);
  if (obj.step_index === 1198) {
    obj.tool_calls.forEach(tc => {
      if (tc.name === 'edit_file') {
        const unescaped = tc.args.Replacement.replace(/\\n/g, '\n').replace(/\\"/g, '"');
        fs.writeFileSync('scratch/slider_css_unescaped.css', unescaped, 'utf8');
        console.log('Saved unescaped CSS! Length:', unescaped.length);
      }
    });
  }
});
