// Name the Final Boss — entry program.
// Writes the boss name, and nothing else, to /output/entry.txt.
// Zero dependencies; deterministic output on every run.
//
// The name: every lesser boss is a disaster the player survives —
// siblings, separate calamities. The final door hides the eldest
// sister, the one the others were named after. "Sister" makes the
// fight personal; "Cataclysm" gives it world-ending scale.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Sister Cataclysm";

// Gate self-check (kit RULES.txt): UTF-8 text of 1 to 60 characters,
// not only white space; judge brief: one to three words, nothing else.
const charCount = [...BOSS_NAME].length;
const wordCount = BOSS_NAME.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 60 || BOSS_NAME.trim() === "") {
  throw new Error(`gate: entry must be 1-60 non-blank characters, got ${charCount}`);
}
if (wordCount < 1 || wordCount > 3) {
  throw new Error(`brief: entry must be one to three words, got ${wordCount}`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
