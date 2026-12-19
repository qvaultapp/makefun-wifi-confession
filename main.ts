// One Line: Your Wi-Fi Router Finally Confesses
// Writes exactly one line (141 of 280 characters) to /output/entry.txt
// (OUTPUT_DIR env overrides for local testing; falls back to ./output if /output is not writable).
const fs = require('fs'), path = require('path');
const line = "Confession: I don't die at 9pm, I clock out \u2014 you microwave popcorn at my face, stream in 4K, then blame me for your cousin's haunted laptop.";
if (line.length > 280 || !line.trim() || line.includes('\n')) throw new Error('line breaks the one-line 280-character gate');
let dir = process.env.OUTPUT_DIR || '/output';
try { fs.mkdirSync(dir, {recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
catch (err) { dir = path.join(process.cwd(),'output'); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
console.log('wrote', path.join(dir,'entry.txt'), line.length, 'characters');
