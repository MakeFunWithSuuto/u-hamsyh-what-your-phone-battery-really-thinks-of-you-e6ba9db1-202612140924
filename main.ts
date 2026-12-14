import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Past midnight, you spent 38% of me on a stranger's 5 a.m. routine and budgeted my last 3% for six alarms.";

function resolveOutputPath(argv: string[]): string {
  return argv[2] ?? "/output/entry.txt";
}

function writeEntry(outputPath: string, line: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, { encoding: "utf8" });
}

writeEntry(resolveOutputPath(process.argv), ENTRY_LINE);
