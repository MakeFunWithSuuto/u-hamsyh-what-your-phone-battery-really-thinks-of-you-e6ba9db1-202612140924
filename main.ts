import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "You spent half my charge scrolling $2M homes, and you're burning my last 3% trying expired promo codes for $2 off.";

function resolveOutputPath(argv: string[]): string {
  return argv[2] ?? "/output/entry.txt";
}

function writeEntry(outputPath: string, line: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, { encoding: "utf8" });
}

writeEntry(resolveOutputPath(process.argv), ENTRY_LINE);
