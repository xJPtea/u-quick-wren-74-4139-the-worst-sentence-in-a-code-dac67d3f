import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `Approved — deleteAll() runs on every login, but the tests are green, so ship it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
