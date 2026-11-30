# boost-x-daily-20261129

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/ZhangHaozhi001/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/ZhangHaozhi001/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

This repository is the entry for the make.fun bounty **boost-x-daily-20261129-2300** (Boost X: quote posts boosting @makefunai on X).

## Entry posts

The entry is the following two X posts by @0xMogul, listed in `POSTS.json`:

- https://x.com/0xMogul/status/2127250351720128661
- https://x.com/0xMogul/status/2127252593428910495

## What the program does

`main.ts` (Node 22, standard library only) only copies `POSTS.json` from the repository root to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (`MAKEFUN_BOT_DIR` defaults to `/bot`, `MAKEFUN_OUTPUT_DIR` defaults to `/output`). It validates `POSTS.json` as JSON with a `posts` array before copying. Nothing the program writes is scored.

Scoring is based on the posts themselves: the reposts, quotes and likes the listed posts draw on X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
