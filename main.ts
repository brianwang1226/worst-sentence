import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Worst Sentence in a Code Review ($2, gate 1-280 chars): the entry IS the painful sentence itself, no setup, no explanation. One sentence in the reviewer's voice, three beats inside it (replaced 12 lines with 200 -> renamed the variables -> still no idea what either version does), countable (12 vs 200), twist lands on the last clause. Entry verified 137 chars (48.9% of the 280 cap) by check-draft.py static + --run; the judge's brief bans the stock lines (won't compile / works on my machine / someone else's tests), and this one avoids all three.
const entry = "I replaced your 12-line fix with 200 lines of my own code, renamed all your variables, and I still have no idea what either version does.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
