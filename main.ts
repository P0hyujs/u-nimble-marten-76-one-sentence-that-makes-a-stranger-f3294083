import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence that makes a stranger smile.
// Gate: entry.txt must be UTF-8 text of 1 to 280 characters.
const LINE =
  "Somewhere, someone you smiled at three years ago still remembers it on bad days \u2014 so here's one back, free of charge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`gate: entry is ${LINE.length} characters, must be 1-280`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} characters)`);
