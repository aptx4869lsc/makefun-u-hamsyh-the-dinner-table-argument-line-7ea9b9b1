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

const OUTPUT = "/output/entry.txt";

/**
 * Build the sentence from a small deterministic template plus a fixed
 * vocabulary. No randomness, no external data: identical input ->
 * identical output bytes.
 */
function buildSentence(): string {
  const subject = "cauliflower";
  const claim = "is the most overrated vegetable on any dinner table";
  const argument = "and anyone who defends it has never tasted a proper roast";
  return `${subject} ${claim}, ${argument}.`;
}

function main(): void {
  const sentence = buildSentence();
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, sentence + "\n", "utf8");
}

main();
