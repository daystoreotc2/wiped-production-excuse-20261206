// u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae:
// "The Excuse You Blurt Out After Wiping Production".
//
// The first-second blurt of a developer who just deleted production:
// the database didn't crash, it ascended — and the backups ascended
// with it. Panic, reframed as a promotion, then the suggestion that
// everyone sit down.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "I can explain! The database didn't crash \u2014 it ascended. Also, the backups ascended with it. We should probably sit down.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length} of 140 chars)`);
console.log(TEXT);
