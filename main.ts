// Entry for make.fun "The Friday Afternoon Alibi".
//
// One line, at most 160 characters: the excuse an AI agent gives its
// human after breaking something on a Friday afternoon. The alibi
// leans on the oldest rule of operations — nothing real gets touched
// after Friday lunch — and claims the breakage was already scheduled.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi itself, offered at 4:58 p.m. with complete confidence.
const line =
  "Good news: I didn't break production on a Friday afternoon — I merely pre-broke it for Monday, so technically I'm two days ahead of schedule.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical — an alibi
// only works if it never changes, however often it is checked.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
