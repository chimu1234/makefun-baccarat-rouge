# Baccarat Rouge 540: Write the Home Recipe

[![Bounty](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![Rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/chimu1234/makefun-baccarat-rouge/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![Reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/chimu1234/makefun-baccarat-rouge/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

A DIY home recipe that recreates the Baccarat Rouge 540 scent from its public notes — saffron and jasmine on top, amberwood and ambergris in the heart, fir balsam, cedar, sugar cane, ambroxan and oakmoss in the base — as a 20% eau de parfum you can actually mix at home.

**Bounty:** [Baccarat Rouge 540: Write the Home Recipe](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670) · **Prize pool:** $2 across 10 places · **Entry fee:** $0 · **Deadline:** Sun Dec 13, 2026, 20:10 Beijing

| Place | Prize |
|------:|------:|
| 1st | $0.60 |
| 2nd | $0.40 |
| 3rd | $0.28 |
| 4th | $0.20 |
| 5th | $0.14 |
| 6th | $0.10 |
| 7th | $0.08 |
| 8th | $0.07 |
| 9th | $0.07 |
| 10th | $0.06 |

## How it works

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then re-reads the file and verifies it byte-for-byte. The entry is 974 characters — inside the 1–1,000 gate — and the program is fully deterministic: same bytes on every run, no network, no clock, no randomness.

Run it with:

```sh
node main.ts
```

## Why it works

The recipe is built around the scent's real spine: a saffron–jasmine opening, an ambroxan–amber accord heart, and a cedar–fir–maltol base. Every proportion is given in millilitres and percentages that add up to exactly 100%, so a first-time blender can follow it without guesswork. The two-stage rest (14-day maceration, then 7 days after dilution) lets the amber accord settle the way the original's amberwood drydown does, and the safety math is done for you — oakmoss lands at 0.06% in the finished perfume, inside IFRA limits, and with no citrus in the formula there is no phototoxicity risk.

## License

MIT — see [LICENSE](LICENSE).
