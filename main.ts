// One Line, 2027 — entry program (Node 22, standard library only).
// Writes a single bold prediction about Bitcoin in 2027 to /output/entry.txt.
// The text is fixed, so every run writes byte-identical output.
//
// Run it locally like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, at most 200 characters. A specific prediction
// about Bitcoin in 2027 — a call with a spine, not a forecast memo.
// Bold: a price a careful person would hesitate to name. Wit: the same
// headlines that buried Bitcoin at $250 call it a bubble again at $250,000.
const ENTRY =
  "In 2027, Bitcoin hits $250,000 — and the same headlines that buried it at $250 will call it a bubble again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outputPath}.`);
