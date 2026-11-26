const fs = require('fs');
const readline = require('readline');

async function findPortrait() {
  const fileStream = fs.createReadStream('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/.system_generated/logs/transcript_full.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('sculpted-portrait-stage') && line.includes('edit_file')) {
      const obj = JSON.parse(line);
      obj.tool_calls.forEach(tc => {
        if (tc.name === 'edit_file' && tc.args.Replacement.includes('sculpted-portrait')) {
          fs.writeFileSync('scratch/portrait_css.css', tc.args.Replacement, 'utf8');
          console.log('Found sculpted-portrait in step:', obj.step_index, 'Length:', tc.args.Replacement.length);
        }
      });
    }
  }
}
findPortrait();
