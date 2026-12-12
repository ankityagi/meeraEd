# Meera's Learning Garden

A Maths and English practice site for Meera, a 7-year-old at a Singapore primary school. It follows the MOE primary syllabuses at Primary 1 and Primary 2: each topic has a Primary 1 warm-up, Primary 2 practice and a Primary 2 challenge.

The home screen is a garden. Each topic is a flower that grows from a seed to a full bloom as stars are earned (60% of a set gives 1 star, 75% gives 2, 90% gives 3).

## What's in it

- **Maths (9 topics):** numbers to 1000, adding and taking away, times and sharing (2, 3, 4, 5 and 10 tables), fractions, money, length, mass and volume, time, shapes and patterns, picture graphs. Questions come with pictures: clocks, coins and notes, rulers, fraction shapes, solid shapes and picture graphs.
- **English (7 topics):** spelling and sounds (with a listen-and-type spelling test), grammar, joining and pointing words, word power, capitals and full stops, building sentences, and short stories to read and answer.
- **Read to me:** a 🔊 button on every question reads it aloud, and a setting reads every question automatically.
- **Today's mix, Fix-it list and Beat the clock** (2-minute rounds on number bonds and times tables).
- **Grown-ups page** behind a parent PIN: a report, settings, a backup code, and `admin.html`, the full progress dashboard.

## Files

- `index.html`: the site
- `math.js`, `english.js`: the question makers
- `mq-sync.js`: the progress log and report maths
- `admin.html`: the parent dashboard

There is no build step. Open `index.html`, or serve the folder with GitHub Pages (Settings > Pages > Deploy from a branch, `main`, root).

## Progress log

Finished sets can be saved to `ankityagi/mathquest-progress` under player code `p4` (Viraj is p1, Vihaan p2, Kabir p3), with no names in the files. Saving needs a fine-grained token, entered once in Grown-ups > Settings on Meera's device. Progress is also kept in the browser.
