// Vibe Check — one funny, specific line naming the vibe our codebase gives off.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our codebase is a 2am warung: everything somehow works, the menu is a README saying 'ask Budi,' Budi quit in 2022, and utils_final_v2_REAL.ts now runs the kitchen.";

// Gate: UTF-8 text, 1-199 characters, not only whitespace, one line.
const line = LINE.trim();
if (line.length < 1 || line.length > 199 || !/\S/.test(line) || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be 1-199 non-blank characters on one line, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
