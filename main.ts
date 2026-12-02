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

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

/**
 * The one-line unpopular food opinion.
 *
 * Built from a fixed pool of opinion fragments joined deterministically.
 * No randomness, no external data: identical runs produce identical bytes.
 */
function buildSentence(): string {
  const subject = "Pineapple on pizza";
  const opinion = "is a culinary crime that no amount of sweetness can excuse";
  const closer = "and anyone who defends it has clearly never been hungry";
  return `${subject} ${opinion}, ${closer}.`;
}

function main(): void {
  const sentence = buildSentence();
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sentence + "\n", "utf8");
  process.stdout.write(sentence + "\n");
}

main();
