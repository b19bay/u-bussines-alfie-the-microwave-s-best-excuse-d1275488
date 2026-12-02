// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// Writes the microwave's excuse, one line, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The plate spun for three minutes, the light was on and the beep was right on schedule — I did everything except the part involving heat, which was never actually in my job description.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
