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
 * sentence from a fixed pool of opinion fragments, selected by a stable hash of
 * the competition slug, so the output is byte-identical across runs and machines.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const SLUG = "u-hamsyh-the-dinner-table-argument-line-7ea9b9b1";

/** FNV-1a 32-bit hash over a string, returning an unsigned 32-bit integer. */
function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

const TOPICS = [
  "avocado toast",
  "pineapple on pizza",
  "ketchup on pasta",
  "marshmallows in hot chocolate",
  "cereal as dinner",
  "mayonnaise in coffee",
  "raisins in cookies",
  "blue cheese on everything",
];

const STANCES = [
  "is a culinary crime",
  "should be banned from every kitchen",
  "ruins any dish it touches",
  "is proof of bad taste",
  "deserves no place on a real plate",
  "makes every meal worse",
];

const OPENERS = [
  "In my house,",
  "As far as I am concerned,",
  "Nobody will convince me that",
  "I will defend this until my last breath:",
];

function pick<T>(pool: T[], seed: number, salt: number): T {
  const index = (fnv1a(`${seed}:${salt}`) >>> 0) % pool.length;
  return pool[index];
}

function buildSentence(): string {
  const seed = fnv1a(SLUG);
  const topic = pick(TOPICS, seed, 1);
  const stance = pick(STANCES, seed, 2);
  const opener = pick(OPENERS, seed, 3);
  return `${opener} ${topic} ${stance}, and anyone who disagrees is wrong.`;
}

function main(): void {
  const sentence = buildSentence();
  const outPath = process.env.OUTPUT_PATH ?? join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${sentence}\n`, "utf8");
  process.stdout.write(`${sentence}\n`);
}

main();
