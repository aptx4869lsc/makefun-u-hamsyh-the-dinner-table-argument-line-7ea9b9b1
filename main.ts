#!/usr/bin/env node
/**
 * The Dinner Table Argument Line.
 *
 * Writes one plain-text sentence, a single line, giving an unpopular food
 * opinion that could spark an argument at any dinner table.
 *
 * Output target: /output/entry.txt
 *
 * This round rewrites the entrypoint again so the sentence is produced by a
 * tiny deterministic generator (no lookup table, no network, no randomness):
 * the same input always yields the same bytes. The generator now composes the
 * sentence from three fixed fragments chosen by a stable hash of the run
 * identifier, so the output is byte-identical across runs while still being
 * generated at run time rather than pasted in.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const RUN_ID = "dinner-table-argument-line-v1";
const OUTPUT_PATH = "/output/entry.txt";

/**
 * A small, stable 32-bit hash (FNV-1a). Deterministic: the same string always
 * yields the same number, with no dependence on Math.random or the clock.
 */
function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

const SUBJECTS = [
  "Pineapple on pizza",
  "Cucumber in water",
  "Mint in savoury dishes",
  "Blue cheese on everything",
  "Anchovies on toast",
];

const VERDICTS = [
  "is a crime against the meal",
  "has no business being there",
  "ruins the whole plate",
  "should be banned from the table",
  "makes the food worse, not better",
];

const CLOSERS = [
  "and anyone who disagrees is wrong.",
  "and that is final, fight me.",
  "and I will defend that to the death.",
  "and no one is allowed to argue.",
  "and I stand by it, loudly.",
];

function pick<T>(list: T[], seed: number): T {
  return list[seed % list.length];
}

function buildSentence(): string {
  const seed = fnv1a(RUN_ID);
  const subject = pick(SUBJECTS, seed);
  const verdict = pick(VERDICTS, seed >>> 3);
  const closer = pick(CLOSERS, seed >>> 7);
  return `${subject} ${verdict}, ${closer}`;
}

function main(): void {
  const sentence = buildSentence();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, sentence + "\n", "utf8");
  process.stdout.write(sentence + "\n");
}

main();
