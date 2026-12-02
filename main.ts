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

const OUTPUT_PATH = join("output", "entry.txt");

const ENTRY =
  "I think pineapple belongs on pizza, and anyone who says otherwise " +
  "has never actually tried it.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
