[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/xtractea/tsv-sort-1222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/xtractea/tsv-sort-1222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

# Byte Golf: Sort TSV Rows by Column Two

Sorts stdin TSV rows ascending by the second column with numeric-aware
(natural) ordering: digit runs compare by value, other text
lexicographically. Stable for ties; a missing second column sorts first.

Example: rows keyed `item10`, `item2`, `item1` come out `item1`,
`item2`, `item10`. Run: `node main.ts`
