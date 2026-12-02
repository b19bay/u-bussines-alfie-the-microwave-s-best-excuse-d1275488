import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave's best excuse: one line, one sentence, 134 chars — inside the 1–280 gate.
const LINE = "The plate spun, the light glowed, the beep went off on schedule — I did everything except heat, which was never in my job description.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
