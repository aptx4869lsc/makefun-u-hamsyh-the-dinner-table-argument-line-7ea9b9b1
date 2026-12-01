#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes one plain-text sentence, a single line, giving an unpopular food
opinion that could spark an argument at any dinner table.

Output target: /output/entry.txt
"""

from __future__ import annotations

import os

ENTRY = (
    "Anyone who puts pineapple on pizza has already lost the right to an "
    "opinion about anything."
)


def main() -> None:
    target = os.environ.get("ENTRY_OUT", "/output/entry.txt")
    os.makedirs(os.path.dirname(target) or ".", exist_ok=True)
    with open(target, "w", encoding="utf-8") as fh:
        fh.write(ENTRY + "\n")


if __name__ == "__main__":
    main()
