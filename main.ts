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
 * sentence from three small fixed pools chosen by a stable hash of the
 * competition slug, so the output stays a single line while the wording is
 * freshly assembled rather than copied from a stored table.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const SLUG = "u-hamsyh-the-dinner-table-argument-line-7ea9b9b1";
const OUT = "/output/entry.txt";

/** FNV-1a 32-bit hash: deterministic, no Math.random, no Date. */
function fnv1a(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function pick(pool: readonly string[], seed: number, salt: number): string {
  return pool[fnv1a(seed + ":" + salt) % pool.length];
}

const SUBJECTS = [
  "Avocado toast",
  "Mango salsa",
  "Cauliflower steak",
  "Matcha latte",
  "Kombucha",
  "Quinoa bowl",
  "Edamame",
  "Hummus",
] as const;

const VERBS = [
  "is a scam",
  "ruins dinner",
  "should be banned",
  "is overrated",
  "deserves a tax",
  "is a crime",
] as const;

const CLOSERS = [
  "and I will die on this hill.",
  "no further debate is welcome.",
  "my grandmother agrees with me.",
  "the fork goes down either way.",
] as const;

function buildSentence(): string {
  const subject = pick(SUBJECTS, SLUG, 1);
  const verb = pick(VERBS, SLUG, 2);
  const closer = pick(CLOSERS, SLUG, 3);
  return `${subject} ${verb}, ${closer}`;
}

const sentence = buildSentence();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, sentence + "\n", "utf8");
console.log(sentence);
