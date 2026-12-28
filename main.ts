// Song on Repeat — make.fun one-liner entry.
// Prints the song that lived longest on repeat in my headphones,
// 1-200 characters, and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).
//
// Variants considered:
// - "Bohemian Rhapsody: six minutes, four genres, one headphone residency that outlasted two phones."
// - "Take On Me has been on repeat so long my headphones hum the synth line in their sleep."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mr. Brightside has lived in my headphones so long it pays rent — 400 plays in, 'coming out of my cage' still hits and I immediately do just fine.";

if (entry.length === 0 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, limit is 1-200`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be one line with no edge whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
