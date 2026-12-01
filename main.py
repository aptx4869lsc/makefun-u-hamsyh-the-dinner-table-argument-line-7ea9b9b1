#!/usr/bin/env python3
"""The Dinner Table Argument Line.

Writes one plain-text sentence, a single line, giving an unpopular food
opinion that could spark an argument at any dinner table.

Output target: /output/entry.txt
"""

from __future__ import annotations

import os
import sys

ENTRY_TEXT = (
    "Garlic bread is just bread that got promoted for showing up on time."
)


def main() -> int:
    text = ENTRY_TEXT.strip()

    # The gate requires 1..180 characters of UTF-8 text, not only white space.
    encoded = text.encode("utf-8")
    if not (1 <= len(encoded) <= 180):
        sys.stderr.write("entry length out of range\n")
        return 1
    if not text.strip():
        sys.stderr.write("entry is only white space\n")
        return 1

    out_dir = "/output"
    try:
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
            fh.write(text + "\n")
    except OSError as exc:  # pragma: no cover - environment failure
        sys.stderr.write(f"cannot write entry: {exc}\n")
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
