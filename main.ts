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
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "output");
const outFile = join(outDir, "entry.txt");

const line =
  "Cauliflower is the beige cardigan of vegetables: safe, polite, and utterly forgettable.";

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");
console.log(line);
