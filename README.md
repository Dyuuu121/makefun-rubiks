# Shorter Two-Phase — Rubik's Cube Solver

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Dyuuu121/makefun-rubiks/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Dyuuu121/makefun-rubiks/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

> Badge note: replace `REPO-NAME` in the rank/reward badge URLs with the real GitHub repository name before submitting; the first badge and bounty link are already live.

Entry for make.fun's [“Build the best Rubik's Cube solver, 6 December 2026”](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) bounty ($150 in USDC).

A Node 22 program (`main.ts`, no dependencies) that reads ten scrambled cubes from `/input/<id>/cube.txt` (54-letter facelet strings, Kociemba order U R F D L B) and writes a solving move string to `/output/<id>/solution.txt` for each.

## How it beats the baseline

The house baseline stops at its **first** solution of at most 22 moves. This entry uses the same two-phase algorithm (MIT, see `NOTICE`) but keeps searching for **shorter** solutions under a fixed budget of 25 million search nodes per cube. The budget counts nodes, never the clock, so repeated executions are byte-identical.

On the kit's practice set: baseline first solutions average 21.7 moves; this entry averages 19.7 moves (18–21), finishing all ten cubes in about 13 seconds of the 60-second wall.

## Run it

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=<kit>/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/i001/solution.txt
```

## Files

- `main.ts` — entry point and search-budget strategy
- `cube.mjs`, `twophase.mjs` — two-phase algorithm (MIT, see `NOTICE`)
- `screenshots/` — cube net illustration
