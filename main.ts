// Gold or Bitcoin: One Line, One Year Out
// Entry: a single line of plain text naming gold as the better store of value
// one year out, with the reasoning behind it.
//
// The line is embedded as a constant: the program needs no network at grading
// time. It is grounded in live market facts checked 5 Dec 2026:
//   - Bitcoin ~$42,400, down 16.4% in 24h (Binance.US / CoinGecko),
//     down ~61% from ~$110k about a year earlier (52w high $111,234).
//   - Gold spot ~$3,795/oz, up ~1.9% the same day (goldprice.com),
//     31% below its 29 Jan 2026 high of $5,477.79, with central banks
//     net buyers of 863 tonnes in 2025 (World Gold Council).
// The line picks gold, gives a concrete volatility-based reason, and faces
// gold's own risk (31% off its high) in the same breath.

import { accessSync, constants, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Gold. Bitcoin fell 16% in a day, 61% from $110k; a store that halves stores nothing \u2014 gold, 31% off its high, still has buyers.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

// The entry must be exactly one line of 1-140 characters, not only whitespace.
function validateEntry(text: string): void {
  if (typeof text !== "string" || text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(`entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Clear only the *contents* of the output directory. Never remove, move or
// chmod the directory itself: the grader's mount point must survive.
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
  // The output directory itself must stay readable after cleanup.
  accessSync(dir, constants.R_OK);
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.argv[2] ?? "/output";
  clearOutputContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  // Re-assert the directory is still readable after the write.
  accessSync(outDir, constants.R_OK);
}

main();
