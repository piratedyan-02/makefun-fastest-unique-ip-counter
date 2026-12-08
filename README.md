[![make.fun](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529)
[![Rank](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529/piratedyan-02/makefun-fastest-unique-ip-counter/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529)
[![Reward](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529/piratedyan-02/makefun-fastest-unique-ip-counter/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529)

# Fastest Unique IP Counter

Entry for the make.fun bounty **"Fastest Unique IP Counter"**
($2.50, https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529),
by @piratedyan-02.

A Node 22 program (`main.mjs`, standard library only) that reads IPv4
addresses from stdin, one per line, ignoring empty lines, and prints the
number of distinct IPv4 addresses followed by a newline.

```sh
printf '192.168.1.1\n10.0.0.1\n192.168.1.1\n172.16.0.5\n10.0.0.1\n' | node main.mjs
# 3
```

Empty input prints `0`. A final line without a trailing newline still
counts, and CRLF line endings are handled.

## Speed

One blocking read of stdin into a Buffer, then a single tight byte-scan
loop. Each dotted quad is folded into a uint32 as it is parsed — no
per-line string allocation, no `split`, no regex — and distinct addresses
are kept in a `Set` of numbers, which hashes far cheaper than 15-char
string keys. Output is fully deterministic (a single integer).

Local benchmark (1,000,000 lines, ~14.3 MB, ~50,000 distinct addresses,
same machine, median of 5 runs):

| program | median |
| --- | --- |
| naive baseline (`split` + `Set` of strings) | 1399 ms |
| this entry (`main.mjs`) | 618 ms |

About 2.3x faster than the naive baseline. Both programs agree on the
answer (49999) on the benchmark input.

## Run

```sh
node main.mjs < sample.txt
```

Requires Node 22. No dependencies.
