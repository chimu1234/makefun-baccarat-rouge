// Baccarat Rouge 540: Write the Home Recipe
// Writes the DIY home recipe for Baccarat Rouge 540 to /output/entry.txt.
// No network, no clock, no randomness, no environment reads beyond
// MAKEFUN_OUTPUT_DIR. Output is deterministic: the same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Baccarat Rouge 540 at home — 20% eau de parfum, 10 ml.

CONCENTRATE (10 ml): saffron infusion 1.5 ml (15%), jasmine absolute 10% 1.0 ml (10%), hedione 1.0 ml (10%), ambroxan 10% 2.0 ml (20%), amber accord (labdanum, benzoin, vanilla) 1.5 ml (15%), cedarwood Virginia 0.8 ml (8%), fir balsam 0.7 ml (7%), ambrette seed 0.5 ml (5%), oakmoss 10% 0.3 ml (3%), ethyl maltol 10% 0.7 ml (7%). Total 100%.

SPINE: saffron–jasmine opening, ambroxan–amber accord heart, cedar–fir–maltol base. Materials from any DIY perfumery supplier.

METHOD: saffron infusion first — 12 threads in 10 ml perfumer's alcohol, 48 hours, strain. Blend base notes first, saffron last. Macerate 14 days in the dark, shaking daily.

DILUTE: 2 ml concentrate + 8 ml perfumer's alcohol = 20% EdP. Rest 7 days, filter into dark glass.

WEAR & STORE: 2 sprays on pulse points; 8+ hours. Cool and dark, 12 months. Patch-test first; oakmoss is 0.06% finished, inside IFRA limits; no citrus, so no phototoxicity.`;

// Gate: the entry must be 1–1,000 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1–1000 range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: re-read the file and check it matches exactly.
// Line endings are normalized to LF before comparing, so a platform
// that rewrites newlines cannot silently change the entry.
const written = readFileSync(outPath, "utf8");
const normalized = written.replace(/\r\n/g, "\n");
if (normalized !== ENTRY) {
  throw new Error("verify failed: written entry.txt does not match the entry text");
}
const writtenBytes = Buffer.byteLength(normalized, "utf8");
const expectedBytes = Buffer.byteLength(ENTRY, "utf8");
if (writtenBytes !== expectedBytes) {
  throw new Error(`verify failed: ${writtenBytes} bytes written, expected ${expectedBytes}`);
}
console.log(`wrote ${outPath} (${chars} chars, ${writtenBytes} bytes, verified)`);
