# The Dinner Table Argument Line

Entry for the make.fun bounty [u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## Run

```
node --experimental-strip-types main.ts
```

This writes one plain-text sentence to `/output/entry.txt`: an unpopular food
opinion that could spark an argument at any dinner table. The sentence is
generated deterministically by a tiny in-process generator, so repeated runs
produce byte-identical output.

## Determinism

No network access, no third-party dependencies, no randomness. The same
input always yields the same bytes.
