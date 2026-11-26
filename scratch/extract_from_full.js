const fs = require('fs');
const readline = require('readline');

async function findLine() {
  const fileStream = fs.createReadStream('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/.system_generated/logs/transcript_full.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('"step_index":1198')) {
      const obj = JSON.parse(line);
      obj.tool_calls.forEach(tc => {
        if (tc.name === 'edit_file') {
          fs.writeFileSync('scratch/slider_css_full.css', tc.args.Replacement, 'utf8');
          console.log('Successfully extracted full CSS! Length:', tc.args.Replacement.length);
        }
      });
      break;
    }
  }
}
findLine();
