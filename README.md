# The Dinner Table Argument Line

Entry for the make.fun bounty [u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## Run

```
node --experimental-strip-types main.ts
```

Writes one plain-text sentence to `/output/entry.txt`.

## How it works

The sentence is generated at run time by a tiny deterministic generator
inside `main.ts`: a stable FNV-1a hash of a fixed run identifier picks one
subject, one verdict and one closer from small fixed fragment lists, then
composes them into a single line. There is no lookup table of finished
sentences, no network access and no randomness, so the same input always
produces byte-identical output.
