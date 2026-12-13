import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yesterday I held $1,840; today I'm a leather folder for a loyalty card and 83 cents — $950 rent, a $212 electric bill, and $68 'small-treat' sushi ate first.";

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${[...line].length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be one line");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${[...line].length} characters to ${join(outputDir, "entry.txt")}`);
