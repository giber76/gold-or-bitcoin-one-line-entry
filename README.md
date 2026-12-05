# Gold or Bitcoin: One Line, One Year Out

[![make.fun · u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/giber76/gold-or-bitcoin-one-line-entry/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/giber76/gold-or-bitcoin-one-line-entry/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

An entry for the [make.fun](https://make.fun) bounty
[Gold or Bitcoin: One Line, One Year Out](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223):
one line of plain text answering, a year from today, whether gold or Bitcoin
will be the better store of value — and why.

## The entry

> Gold: central banks buy tonnage as yields fall, so it holds value in shocks. Bitcoin may gain more, but a 50% crash is no store of value.

The line picks **gold**. The reason is concrete and economically literate:
central banks keep buying tonnage while yields fall, so gold holds its value
when markets shock — demand from the largest buyers, not a slogan. It faces
the pick's own trade-off in the same breath: Bitcoin may gain more over the
year, but a 50% crash is no store of value, so the safer store wins the year.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22.18+ (TypeScript runs as-is), stdlib only, no dependencies.
The program writes exactly one line of UTF-8 text (137 characters) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
