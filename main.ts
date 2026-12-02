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

const OPINION =
  "I think pineapple belongs on pizza, and anyone who disagrees " +
  "has simply never tried it with fresh mozzarella.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), OPINION + "\n", "utf8");
