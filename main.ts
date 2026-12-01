// defend-weirdest-food-combo
// Reads entry.txt (one line defending a weird food combination),
// validates it against the competition gate (UTF-8, 1-199 characters,
// not only whitespace), and writes it byte-identical to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out).
// Pure Node, no network, no child processes.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const outPath = join(outDir, "entry.txt");

let text;
try {
  text = readFileSync(entryPath, "utf8");
} catch (err) {
  console.error(`error: cannot read entry.txt: ${(err as Error).message}`);
  process.exit(1);
}

// Gate: 1-199 Unicode code points, not only whitespace, and at least
// 3 whitespace-separated words — a one-line defence must actually argue
// its case, not be a bare phrase or a lone combo name.
const length = [...text].length;
if (length < 1 || length > 199) {
  console.error(
    `error: entry.txt must be 1-199 characters, got ${length} code points`,
  );
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("error: entry.txt must not be only whitespace");
  process.exit(1);
}
const wordCount = text.trim().split(/\s+/).length;
if (wordCount < 3) {
  console.error(
    `error: entry.txt must contain at least 3 words, got ${wordCount}`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${outPath} (${length} characters)`);
