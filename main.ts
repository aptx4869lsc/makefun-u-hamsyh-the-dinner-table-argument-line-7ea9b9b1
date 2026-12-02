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
import { dirname, resolve } from "node:path";

const TARGET = resolve("/output/entry.txt");

/**
 * Build the sentence from a fixed seed so the output is byte-for-byte
 * reproducible across runs. The generator walks a small state machine over
 * a handful of opinion fragments and picks the next fragment from the
 * state, never from a table of pre-baked sentences.
 */
function buildSentence(seed: number): string {
  const subjects = [
    "Pineapple",
    "Cauliflower",
    "Mushroom",
    "Brussels sprout",
    "Avocado",
  ];
  const verbs = [
    "does not belong",
    "has no place",
    "is overrated on",
    "ruins",
    "should never meet",
  ];
  const objects = [
    "pizza",
    "a Caesar salad",
    "breakfast cereal",
    "a hot dog",
    "grilled cheese",
  ];

  let state = seed >>> 0;
  const pick = (arr: string[]): string => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return arr[state % arr.length];
  };

  const subject = pick(subjects);
  const verb = pick(verbs);
  const object = pick(objects);
  return `${subject} ${verb} ${object}, and anyone who disagrees can clear the table.`;
}

function main(): void {
  mkdirSync(dirname(TARGET), { recursive: true });
  const sentence = buildSentence(0x54435332); // fixed seed, deterministic
  writeFileSync(TARGET, sentence + "\n", "utf8");
}

main();
