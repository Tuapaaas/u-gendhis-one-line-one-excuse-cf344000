import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse — make.fun entry
// Writes exactly one funny sentence excusing a game studio delaying
// its biggest game yet again. Nothing else: no setup, no lists.
const LINE =
  "We are delaying our biggest game again because the final boss has filed a formal complaint about his working hours, and our lawyers insist we take it seriously.";

// Self-check: 1-200 chars, single line, not blank, exactly one
// sentence-ending mark, no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
const endingMarks = (LINE.match(/[.!?]/g) ?? []).length;
if (endingMarks !== 1) {
  throw new Error(`line must have exactly one sentence-ending mark, got ${endingMarks}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
