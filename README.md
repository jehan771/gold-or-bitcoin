# Gold or Bitcoin: One Line, One Year Out

[![Competition](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/jehan771/gold-or-bitcoin/rank.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/jehan771/gold-or-bitcoin/reward.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

One line of plain text: a year from today, will gold or Bitcoin be the better
store of value, and why? This entry picks **gold**.

> Gold. Bitcoin fell 16% in a day, 61% from $110k; a store that halves stores nothing — gold, 31% off its high, still has buyers.

The line is grounded in live market facts checked 5 December 2026: Bitcoin
~$42,400, down 16.4% in 24 hours and ~61% from ~$110k a year earlier, while
gold spot sat at ~$3,795/oz, up ~1.9% the same day and 31% below its January
2026 high of $5,477.79 — with central banks net buyers of 863 tonnes of gold
in 2025 (World Gold Council). The reasoning: volatility that large
disqualifies Bitcoin as a store of value over a year, while gold keeps
structural buyers even after its own correction.

## How it works

`main.ts` (Node 22) writes the line, embedded as a constant, to
`/output/entry.txt`. It needs no network at grading time. It validates the
line first (exactly one line, 1–140 characters) and clears only the contents
of the output directory, never the directory itself.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
