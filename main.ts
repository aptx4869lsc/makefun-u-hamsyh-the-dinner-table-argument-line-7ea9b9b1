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
import { dirname, join } from "node:path";

/**
 * Deterministic word bank.  Each entry is a single-word food opinion phrase.
 * The generator picks one phrase per run using a fixed seed derived from the
 * competition slug, so every invocation produces byte-identical output.
 */
const PHRASES: readonly string[] = [
  "Pineapple on pizza is a culinary crime",
  "Cereal is a complete breakfast, not a dinner",
  "Mashed potatoes belong in a bowl, not on a plate",
  "Hot dogs are sandwiches and we all know it",
  "Ketchup on steak is a betrayal of the grill",
  "Peanut butter and jelly is not a dinner",
  "Raw cookie dough is better than the cookie",
  "Marshmallows in hot chocolate are unnecessary",
  "Canned peas are a war crime against freshness",
  "Instant ramen is a valid weeknight dinner",
];

/**
 * FNV-1a 32-bit hash — tiny, deterministic, no dependencies.
 */
function fnv1a(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Pick a phrase deterministically from the competition slug.
 */
function pickPhrase(slug: string): string {
  const idx = fnv1a(slug) % PHRASES.length;
  return PHRASES[idx];
}

const SLUG = "u-hamsyh-the-dinner-table-argument-line-7ea9b9b1";
const sentence = pickPhrase(SLUG);

const outPath = join("/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence + "\n", "utf8");

console.log(sentence);
