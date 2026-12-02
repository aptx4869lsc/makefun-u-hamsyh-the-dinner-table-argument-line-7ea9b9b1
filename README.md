# The Dinner Table Argument Line

Entry for the make.fun bounty [u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## Run

```
node --experimental-strip-types main.ts
```

This writes one plain-text sentence to `/output/entry.txt`: an unpopular food
opinion that could spark an argument at any dinner table.

## Determinism

The line is produced by a fixed generator with no randomness, no network and
no lookup tables, so two runs over the same input produce byte-identical
output. The entrypoint prints the sha256 of the payload it writes as a
guard.

## Layout

- `main.ts` — the entrypoint the grader runs.
- `LICENSE` — MIT (SPDX-License-Identifier: MIT).
- `.makefun/owner.json` — the account wallet claim file.
