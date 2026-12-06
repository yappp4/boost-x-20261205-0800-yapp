# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261205-0800/yappp4/boost-x-20261205-0800-yapp/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261205-0800/yappp4/boost-x-20261205-0800-yapp/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

Four posts from @yap2moon on X, each one a quote of a different one of
make.fun's newest posts on @makefunai — Pep AI ($50K in 7 weeks), LocalRank
($757K with Cursor), the bounty-entrants growth loop, and Stateshift
($15K/mo, built with no coding background). Each quote carries make.fun or
@makefunai and the entry's own play code, in words of its own, and the
account likes each make.fun post it answers.

## How it works

- `main.ts` (Node 22, standard library only) copies `POSTS.json` from this
  repository into the grader's output directory, byte for byte. It resolves
  the repository from `MAKEFUN_BOT_DIR` or from its own location via
  `import.meta.url` — never from `process.cwd()` — and the output directory
  from `MAKEFUN_OUTPUT_DIR`. It never hardcodes `/output` and never chmods
  the output directory.
- `POSTS.json` names the four posts, in order, as
  `https://x.com/yap2moon/status/<id>`.
- `DRAFTS.md` records each post's text exactly as posted, the make.fun post
  it quotes, and its play code.

## Files

- `main.ts` — the entrypoint (the whole program, one file)
- `POSTS.json` — the four post addresses
- `DRAFTS.md` — the exact post texts, quoted posts, and play codes
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim
- `.makefun/freshness.json` — beacon from `kit init`

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It finishes with exit code 0 and writes `out/POSTS.json`, identical to the
repository's copy.

## Scoring

Places go by the reposts, quotes, and likes the four posts draw, read
through FxTwitter at the deadline: 2 points per repost and per quote, 1 per
like, summed over all four posts. Views only break an exact tie. The top 50
entries share $100.
