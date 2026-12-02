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
  "Pineapple belongs on pizza, and anyone who disagrees is" +
  " deliberately ruining dinner.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), OPINION + "\n", "utf8");
