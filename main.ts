/**
 * Entry for the "The Funniest 'Did You Run the Tests?' Excuse" make.fun bounty.
 *
 * Output: Writes the exact 129-character reply with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I ran the tests. All 47 passed. They were written by me, for me, about code I haven't pushed yet — but the vibes were immaculate.";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  // Verify the write landed exactly (no trailing newline added, no truncation).
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
