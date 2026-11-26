import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fridge Roast: One Line, Biggest Laugh
// A single original one-line roast, written out by this program.
const LINE =
  "Your fridge is so empty, the light only turns on to check if anyone's still home.";

const MAX_CHARS = 140;

if (LINE.length === 0) {
  throw new Error("roast line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("roast line must be exactly one line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`roast line exceeds ${MAX_CHARS} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character roast to ${join(outDir, "entry.txt")}`);
