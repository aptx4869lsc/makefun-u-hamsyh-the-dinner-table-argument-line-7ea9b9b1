#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes one plain-text sentence, a single line, giving an unpopular food
opinion that could spark an argument at any dinner table.

Output target: /output/entry.txt
"""

from __future__ import annotations

import os

ENTRY = "Pineapple belongs on pizza, and anyone who disagrees has never\nreally tried it."


def main() -> None:
    """Write the entry sentence to /output/entry.txt."""
    out_dir = "/output"
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
        fh.write(ENTRY)


if __name__ == "__main__":
    main()
