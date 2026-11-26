import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Grader contract (program/v1, Node 22, no network, read-only /bot):
// write exactly one file, entry.txt, into $MAKEFUN_OUTPUT_DIR. The gate
// requires entry.txt to be UTF-8 text of 1-120 characters, not only
// whitespace. The program is deterministic: two runs must produce
// byte-identical output. Never write into the script's own directory
// and never delete the output directory (it is a mount point).
const ENTRY =
  "Day 9 in the vacuum cleaner. Dark, loud, and my twin just texted: she's a dish rag now and she's never been happier.";

// The gate's rules, checked here before anything is written so a bad
// line fails loudly in the sandbox instead of silently scoring 0.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Guard: the output directory must never be the script's own directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
if (resolve(outDir) === resolve(scriptDir)) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be the script directory");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
