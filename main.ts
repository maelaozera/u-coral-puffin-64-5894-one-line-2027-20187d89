// One Line, 2027 — entry program (Node 22, standard library only).
// Writes a single bold prediction about Bitcoin in 2027 to /output/entry.txt.
// The text is fixed, so every run writes byte-identical output.
//
// Run it locally like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is built from two halves so each half can be reasoned about
// on its own: the bold call first, then the punchline about the headlines.
const CALL = "In 2027, Bitcoin hits $250,000";
const PUNCHLINE =
  " — and the same headlines that buried it at $250 will call it a bubble again.";

// A specific prediction about Bitcoin in 2027 — a call with a spine, not
// a forecast memo. Bold: a price a careful person would hesitate to name.
// Wit: the same headlines that buried Bitcoin at $250 call it a bubble
// again at $250,000.
function buildEntryText(): string {
  return `${CALL}${PUNCHLINE}`;
}

// Gate: the entry must be one sentence, 1–200 characters, and contain
// more than whitespace. Anything else is a bug, not an entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${text.length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be blank.");
  }
  // One line means one line: no newline characters may sneak in, and the
  // text must end with a full stop, not trailing whitespace.
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line.");
  }
  if (text !== text.trimEnd() || !text.endsWith(".")) {
    throw new Error("Entry must end with a full stop and no trailing space.");
  }
}

function writeOutput(text: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

const entry = buildEntryText();
validateEntry(entry);
const outputPath = writeOutput(entry);
console.log(`Wrote ${entry.length} characters to ${outputPath}.`);
