import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Thanks for writing — away until Monday, probably still finding sand in my shoes; yours is first in line when I'm back.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
