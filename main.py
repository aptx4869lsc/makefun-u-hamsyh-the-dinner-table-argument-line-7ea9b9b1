#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes one plain-text sentence, a single line, giving an unpopular food
opinion that could spark an argument at any dinner table.

Output target: /output/entry.txt
"""

from __future__ import annotations

import os

OPINION = (
    "Cucumbers are just water wearing a green costume, and anyone who "
    "claims they add real flavour to a salad is just being polite."
)


def build_entry() -> str:
    """Return the single-line entry text."""
    return OPINION.strip()


def main() -> int:
    """Write the entry text to /output/entry.txt and return success."""
    text = build_entry()
    target = os.environ.get("ENTRY_TARGET", "/output/entry.txt")
    directory = os.path.dirname(target)
    if directory:
        os.makedirs(directory, exist_ok=True)
    with open(target, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
