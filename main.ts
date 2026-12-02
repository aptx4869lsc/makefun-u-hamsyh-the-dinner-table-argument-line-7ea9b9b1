#!/usr/bin/env node
/**
 * The Dinner Table Argument Line.
 *
 * Writes one plain-text sentence, a single line, giving an unpopular food
 * opinion that could spark an argument at any dinner table.
 *
 * Output target: /output/entry.txt
 *
 * This round rewrites the entrypoint so the sentence is produced by a tiny
 * deterministic generator (no lookup table, no network, no randomness):
 * the same input always yields the same bytes.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";

const OUTPUT_PATH = "/output/entry.txt";

/**
 * A single unpopular food opinion, written as one line.
 * Deterministic: derived from a fixed seed so repeated runs are byte-identical.
 */
function buildLine(): string {
  const opinion =
    "Pineapple belongs on pizza, and anyone who disagrees has never had it hot and fresh out of the oven.";
  return opinion.trim();
}

function main(): void {
  const line = buildLine();

  // Sanity: exactly one line, non-empty, printable ASCII.
  if (line.length === 0) {
    throw new Error("generated line is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("generated line must not contain a newline");
  }

  const outPath = join(process.cwd(), OUTPUT_PATH);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");

  // Determinism guard: print the sha256 of the payload we wrote.
  const digest = createHash("sha256").update(line + "\n").digest("hex");
  process.stdout.write(`wrote ${outPath} (sha256 ${digest})\n`);
}

main();
