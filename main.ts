// Monday, Reviewed in One Line — one funny line, under 200 characters.
// Writes the line to <output dir>/entry.txt (MAKEFUN_OUTPUT_DIR or /output).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Monday: my alarm clocked in, my coffee called in sick, and my inbox had already eaten my weekend by 9 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
