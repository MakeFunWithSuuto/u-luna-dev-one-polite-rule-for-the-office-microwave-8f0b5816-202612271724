import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// Refined after critique: flips the classic fish ban into a warm, absurdly polite pairing rule (124 chars)
const RULE =
  "If you microwave fish, please warm a cinnamon roll right after so the whole office can spend the afternoon happily confused.";

function validateRule(text: string): string {
  const trimmed = text.trim();
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Rule must be a single line");
  }
  const charCount = [...trimmed].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Rule length ${charCount} is outside 1..${MAX_CHARS}`);
  }
  return trimmed;
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const rule = validateRule(RULE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), rule, "utf8");
}

main();
