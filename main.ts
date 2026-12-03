import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Murmuration";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const outFile = `${outDir}/entry.txt`;

if (WORD.split(/\s+/).length !== 1) {
  throw new Error("entry must be exactly one word");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must be exactly one word");
}
if (WORD.trim() !== WORD || WORD.length === 0) {
  throw new Error("entry must be a single non-empty word");
}
if ([...WORD].length > 280) {
  throw new Error("entry exceeds the 280-character gate");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== WORD) {
  throw new Error("read-back mismatch: written file differs from the word");
}
console.log(`wrote ${[...WORD].length} characters to ${outFile}`);
