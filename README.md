# The Dinner Table Argument Line

`main.py` writes one plain-text sentence to `/output/entry.txt`:

> Garlic bread is just bread that got promoted for showing up on time.

It is a single line, 180 characters or fewer, and states an unpopular food
opinion sharp enough to start an argument at a dinner table.

Run it with:

```
python3 main.py
```

The program is deterministic: the same run always writes the same bytes.
It uses only the Python standard library and needs no network access.
