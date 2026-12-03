// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Writes one line (1-280 chars) to /output/entry.txt, UTF-8, no trailing newline.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I read all three paragraphs, felt every word, drafted a four-paragraph reply in my head, and then my thumb filed it under k.";

const MAX_CHARS = 280;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// /output is a mount point: never remove the directory itself, only its contents.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outputDir, "entry.txt")}`);
