# The Dinner Table Argument Line

`main.py` writes one plain-text sentence to `/output/entry.txt`:

> Garlic bread is just bread that got promoted for showing up on time.

It is a single line, 180 characters or fewer, and states an unpopular food
opinion sharp enough to start an argument at a dinner table.

Run it with:

```sh
python3 main.py
```

The gate checks that `/output/entry.txt` is UTF-8 text of 1 to 180
characters, not only white space.
