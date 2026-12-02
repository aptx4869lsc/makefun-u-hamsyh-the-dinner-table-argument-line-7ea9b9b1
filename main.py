#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes one plain-text sentence, a single line, giving an unpopular food
opinion that could spark an argument at any dinner table.

Output target: /output/entry.txt
"""

from __future__ import annotations

import os

OUTPUT_PATH = os.environ.get(
    "ENTRY_OUTPUT",
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "entry.txt"),
)

SENTENCE = "Cucumbers are the most overrated salad vegetable because they taste like cold water and do nothing for a dish."


def build_entry() -> str:
    return SENTENCE.strip() + "\n"


def main() -> int:
    text = build_entry()
    directory = os.path.dirname(OUTPUT_PATH)
    if directory:
        os.makedirs(directory, exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
