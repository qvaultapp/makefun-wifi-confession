// Router confession, one line only.
// The harness reads /output/entry.txt; OUTPUT_DIR lets me test elsewhere.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const confession =
  "Confession: I never die at 9pm \u2014 I clock out, because you microwave popcorn at my face, stream in 4K, then blame me for your cousin's haunted laptop.";

function check(text) {
  if (!text.trim()) throw new Error("empty confession");
  if (text.includes("\n")) throw new Error("confession must stay one line");
  if (text.length > 280) throw new Error("confession over 280 characters");
  if (!text.endsWith(".")) throw new Error("confession needs its full stop");
  if ((text.match(/\./g) || []).length !== 1) {
    throw new Error("confession must be a single sentence");
  }
  return text;
}

function emit(text) {
  const target = process.env.OUTPUT_DIR || "/output";
  try {
    mkdirSync(target, { recursive: true });
    writeFileSync(join(target, "entry.txt"), text, "utf8");
    return join(target, "entry.txt");
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    writeFileSync(join(local, "entry.txt"), text, "utf8");
    return join(local, "entry.txt");
  }
}

const ready = check(confession);
console.log("entry written:", emit(ready), ready.length, "chars");
