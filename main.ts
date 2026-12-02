// Final Boss entry program — writes the one boss name to entry.txt.
// The entry is a single original name, nothing else: 3 words, 17 characters,
// inside the competition's 1–60 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The First Funeral";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars): ${ENTRY}`);
