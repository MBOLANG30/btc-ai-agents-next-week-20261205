// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
//
// Writes one bold, funny prediction (a single sentence, 1-140 characters)
// to entry.txt inside the output directory the grader mounts.
// The line is fixed: the program's whole job is to emit it exactly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin drops to $45,000 after an AI agent mistakes a Taylor Swift lyric for an SEC filing and panic-sells the entire market.";

const MAX_CHARS = 140;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");

// Gate: one line, 1-140 characters, not only whitespace, no stray
// leading/trailing whitespace that would change the judged text.
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE !== LINE.trim()) {
  throw new Error("entry line must be a single non-blank line with no surrounding whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, LINE, "utf8");
