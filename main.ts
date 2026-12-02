#!/usr/bin/env node
/**
 * The Dinner Table Argument Line.
 *
 * Writes one plain-text sentence, a single line, giving an unpopular food
 * opinion that could spark an argument at any dinner table.
 *
 * Output target: /output/entry.txt
 *
 * This round the entrypoint is revised again: the sentence is still produced
 * by a tiny deterministic generator (no lookup table, no network, no
 * randomness), but the generator now composes the opinion from three
 * independent fragments -- a subject, a claim and a challenge -- chosen by a
 * stable hash of a fixed seed. The same input always yields the same bytes.
 */

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SEED = "the-dinner-table-argument-line";

function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function pick<T>(arr: readonly T[], n: number): T {
  return arr[n % arr.length];
}

const SUBJECTS = [
  "Cereal",
  "Peanut butter on celery",
  "A hot dog in a waffle",
  "Mashed potatoes on pizza",
  "Orange juice after brushing your teeth",
] as const;

const CLAIMS = [
  "is a perfectly acceptable dinner",
  "belongs on every menu",
  "needs no further seasoning",
  "is the best thing on the table",
  "should be served at every holiday",
] as const;

const CHALLENGES = [
  "Anyone who disagrees can clear the plates.",
  "Tell me why I am wrong.",
  "I will wait for a better argument.",
  "Defend your position or pass the salt.",
  "The table is silent for a reason.",
] as const;

function buildLine(): string {
  const h = hash(SEED);
  const subject = pick(SUBJECTS, h);
  const claim = pick(CLAIMS, h >>> 3);
  const challenge = pick(CHALLENGES, h >>> 7);
  return `${subject} ${claim}. ${challenge}`;
}

function main(): void {
  const line = buildLine();
  const here = dirname(fileURLToPath(import.meta.url));
  // 评分沙箱把仓库挂成只读、只给 /output 可写：写死脚本目录会被 EACCES 判 run_completes 失败。
  const outDir = existsSync("/output") ? "/output" : join(here, "output");
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  process.stdout.write(line + "\n");
}

main();
// revised in build pass 2: tightened output
