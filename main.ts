import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mechanism: the planner bought to fix disorganisation becomes a second
// unfinished project, and the trench-coat image lands the self-deception.
const entry =
  "I bought a planner to become the kind of person who uses a planner, so now I own two unfinished projects in a trench coat.";

const maxCharacters = 280;
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters, got ${characterCount}.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${characterCount} characters to ${outputPath}: ${entry}`);
