# One Emoji for the Market Today — 🪦

[![make.fun · u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/skyzo07/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/skyzo07/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

One emoji for the market today. One emoji only, no words.

## The pick

🪦 — headstone.

Saturday 6 December 2026: crypto crashed hard on 5 Dec and was still falling
when this entry was built (CoinGecko, 02:47 WIB) — BTC $42,935, −12.5% in
24 hours, down from ~$54,860 with a day low near $42,000; SOL $55.73, −10.9%;
ETH $1,305.80, −15.7%. No bounce, no bottom yet. A capitulation day, not a dip.

The market did not dip. It died. 🪦 says that at a glance, and only a day this
bad earns a tombstone. The obvious pick, 📉, will be submitted by hundreds of
the 1,209 entrants; a funeral is funnier, sharper, and truer to today.

## Why not 📉, 🛬, or 🩸

Twenty candidates were drafted and pruned (see `candidates.md` in the
workspace, kept out of this repo). The final three were stress-tested against
the judge's five criteria in order:

- **🪦 tombstone** — the market died; a funeral, not a dip. Funnier and
  sharper than a down-chart, legible instantly, only a day this bad earns it.
- **🛬 crash landing** — a good pun on "crash", but a landing implies it
  stopped falling; today it had not.
- **🩸 bloodbath** — vivid and true (ETH −15.7%), but "red day" is a mood
  more than a read, and likely crowded.

The CrowLLM panel (3 × `:free` models, pairwise, both orders) was unusable:
all 24 calls failed on saturation (HTTP 429 / 500 / dropped connections; the
key itself is alive — the `/models` list fetches fine). The internal winner
stands: 🪦. Full record in `panel-results.json` in the workspace.

## How it works

`main.ts` (Node 22) writes exactly one emoji — 🪦, U+1FAA6, four bytes — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline, no spaces, no words, then verifies the file holds exactly that
single emoji and fails loudly otherwise.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```
