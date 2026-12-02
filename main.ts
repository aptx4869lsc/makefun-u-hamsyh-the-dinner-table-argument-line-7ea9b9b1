#!/usr/bin/env node
/**
 * The Dinner Table Argument Line.
 *
 * Writes one plain-text sentence, a single line, giving an unpopular food
 * opinion that could spark an argument at any dinner table.
 *
 * Output target: /output/entry.txt
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OPINION =
  "Cucumbers are just water wearing a green costume, and anyone who " +
  "claims they add real flavour to a salad is just being polite.";

function buildEntry(): string {
  return OPINION.trim();
}

function main(): void {
  const target =
    process.env.ENTRY_TARGET === undefined
      ? "/output/entry.txt"
      : process.env.ENTRY_TARGET;
  const directory = dirname(target);
  if (directory && directory !== ".") {
    mkdirSync(directory, { recursive: true });
  }
  writeFileSync(target, buildEntry() + "\n", "utf8");
}

main();
