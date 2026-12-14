// Entry for "The Coco Mademoiselle Copycat Perfume Recipe Contest".
// Writes one original inspired-by DIY perfume recipe to entry.txt in
// $MAKEFUN_OUTPUT_DIR (falling back to /output), then reads it back and
// verifies it byte for byte. Deterministic: no network, clock, or random.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Citrus-Rose Patchouli: inspired-by DIY perfume, not the commercial formula.
Makes 10 ml, about $4 a bottle after starter oils. Need: 10 ml spray bottle, dropper, perfumer's alcohol or 190-proof vodka.
Blend, 40 drops = 100%: bergamot (FCF, sun-safe) 6 drops/15%, Sicilian orange 5/12.5%, May rose 7/17.5%, jasmine 5/12.5%, lychee fragrance oil 3/7.5%, patchouli 5/12.5%, vetiver 2/5%, vanilla 4/10%, white musk fragrance oil 3/7.5%.
1) Build upside down: base first (patchouli, vetiver, vanilla, musk), then heart (rose, jasmine, lychee); swirl 30s.
2) Citrus last, so it stays bright; top with 8 ml alcohol (20% fragrance), shake 1 min.
3) Rest 2 hours, spray wrists and neck; optional 48 hours mellows patchouli.
Safety: patch-test first; avoid eyes, broken skin, flames; stop if irritated.
`;

// Gate: UTF-8 text of 1 to 800 characters, not only white space.
// The trailing newline is part of ENTRY and counts toward the limit.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}

// The nine blend percentages must sum to exactly 100.
const percents = [...ENTRY.matchAll(/(\d+(?:\.\d+)?)%/g)]
  .map((m) => Number(m[1]))
  .filter((n) => n !== 100 && n !== 20);
const percentSum = percents.reduce((a, b) => a + b, 0);
if (percents.length !== 9 || percentSum !== 100) {
  throw new Error(`blend percentages sum to ${percentSum}, expected 100`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: the file on disk must equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("readback mismatch: entry.txt differs from the recipe");
}

console.log(`wrote ${outPath}: ${chars} characters, percentages sum to 100`);
