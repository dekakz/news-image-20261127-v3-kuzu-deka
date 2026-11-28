# The World in One Day — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/dekakz/news-image-20261127-v3-kuzu-deka/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/dekakz/news-image-20261127-v3-kuzu-deka/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A one-page broadsheet of Friday 27 November 2026: **40 stories, 10 regions,
23 fields, 13 drawn scenes** — every story first reported that day, dated,
checked, and filed by region and field.

## The day

Three verified, specific, named leads:

1. **Russia fires 155 drones at Ukraine** — 83 jet-powered Shaheds, 110
   downed by 08:00 Friday, hits at 27 sites.
2. **EU summit ends with no budget deal** — no 2028–2034 budget, the €45bn
   Ukraine loan backed by 24 of 27 but not approved.
3. **U.S. disables Iran blockade runner** — a jet hits the stern of the
   Palau-flagged M/V Pacific Archer in the Gulf of Oman; propulsion dead,
   crew unharmed.

Five supporters (New Zealand's 65–65 deadlock, the Houthi/Hormuz escalation
with Brent near $96, China's stocks soaring 4.2%, Kuwait's diplomatic
fallout, Karachi's toll rising to 8), a world map with 8 pinned cities, a
UTC timeline, 32 briefs, and a 9-item DATE CHECK naming the stories that
are *not* 27 November news (the Kuwait attack was Thursday 26 Nov, the
Netanyahu statement Wednesday 25 Nov, and more).

Every story carries a one-line WHY IT MATTERS. Nothing is undated, and no
single disputed figure is printed (Brent is "near $96, up ~4% on the week").

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` into the
grader output directory and verifies the copy byte-for-byte (size ≤ 1 MiB,
matching SHA-256). The image is rendered by `draw27v3.py` (not part of the
entry) with PIL and system Liberation fonts; the entry itself is only
`entry.png` + `main.ts`.

## Run

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is 1024×1024, 253,054 bytes, deterministic across runs.
