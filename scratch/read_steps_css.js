const fs = require('fs');
const lines = fs.readFileSync('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/.system_generated/logs/transcript.jsonl', 'utf8').trim().split('\n');

[1198, 1293, 1298].forEach(s => {
  lines.forEach(l => {
    const obj = JSON.parse(l);
    if (obj.step_index === s) {
      console.log('=== STEP ' + s + ' ===');
      if (obj.tool_calls) {
        obj.tool_calls.forEach(tc => {
          if (tc.name === 'edit_file' || tc.name === 'write_file') {
            console.log('Path:', tc.args.Path);
            console.log('Replacement length:', tc.args.Replacement?.length);
            console.log(tc.args.Replacement);
          }
        });
      }
    }
  });
});
