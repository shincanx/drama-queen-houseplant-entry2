// Drama Queen Houseplant — entry 2 (make.fun, program/v1, Node 22).
// Writes one dramatic line in the voice of an unwatered houseplant to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints it.
// Gate: entry.txt must be UTF-8 text of 1-140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am not dying of thirst. I am documenting. Every brown leaf is a witness statement, and the trial starts the day I fall over.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify what was actually written: one line, 1-140 chars,
// no trailing newline or whitespace (the gate counts the file as-is).
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the final line");
}
if (written.length < 1 || written.length > 140 || written.trim() !== written) {
  throw new Error(`entry.txt is ${written.length} chars, must be 1-140, no surrounding whitespace`);
}
console.log(LINE);
