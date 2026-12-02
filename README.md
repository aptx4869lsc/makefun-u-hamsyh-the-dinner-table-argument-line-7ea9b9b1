# The Dinner Table Argument Line

Entry for the make.fun bounty [u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## Run

```
node --experimental-strip-types main.ts
```

Writes one plain-text sentence to `/output/entry.txt`.

## How it works

The sentence is assembled at runtime from three small fixed pools
(subjects, verbs, closers) chosen by a deterministic FNV-1a hash of the
competition slug. There is no lookup table, no network and no randomness, so
the same input always yields the same bytes.
