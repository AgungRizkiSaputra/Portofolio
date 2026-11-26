const fs = require('fs');
const readline = require('readline');

async function findLang() {
  const fileStream = fs.createReadStream('C:/Users/agung/.gemini/antigravity/brain/0efee95d-bc32-4388-81c5-1ec653350fbb/.system_generated/logs/transcript_full.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('language-switch-studio') && line.includes('edit_file')) {
      const obj = JSON.parse(line);
      obj.tool_calls.forEach(tc => {
        if (tc.name === 'edit_file' && tc.args.Replacement.includes('language-switch-studio')) {
          console.log('Found language-switch-studio in step:', obj.step_index);
          console.log(tc.args.Replacement.slice(0, 1000));
        }
      });
      break;
    }
  }
}
findLang();
