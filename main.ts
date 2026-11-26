import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You've reached Blue. I knocked a glass off the counter to test gravity. Gravity works. Leave a message after the beep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
