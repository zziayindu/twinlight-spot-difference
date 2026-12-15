# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zziayindu/twinlight-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zziayindu/twinlight-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the make.fun competition
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
($100 shared by the top 50).

**Two paintings. A handful of quiet lies. Find every one.**

## The game

Six hand-drawn (in code) paintings hang side by side with their twins —
nearly identical, except for 8–10 quiet lies each:

1. **Harbour Dawn** (8) — a swollen sun, a re-coloured lighthouse, extra gulls…
2. **Alpine Village** (9) — a cable car, a snowless peak, a missing swan…
3. **Desert Observatory** (9) — a ringless planet, a new star, camels…
4. **Rain Garden** (8) — swapped rainbow bands, a vanished frog, a snail…
5. **Night Market** (10) — lanterns, a renamed sign, a cat that left its crate…
6. **Coral Cove** (10) — a turtle's missing spot, an opened treasure chest…

Every painting shows both pictures side by side, brass-and-teal markers on
the differences you have found, and a big counter of how many still remain.

- **Mouse:** click a difference in either painting.
- **Keyboard:** arrow keys (or WASD) steer the brass ring, `Enter` marks,
  `1`–`6` choose a painting, `H` hint, `P` pause, `R` restart, `M` mute.
- **Scoring:** 100 points per find, +15 per streak step; a wrong mark costs
  25, a hint costs 50; finishing pays a completion bonus plus a speed bonus
  (and a flawless bonus for a painting with no misses), graded with stars.
- Three hints per painting, a live clock, pause, synthesized WebAudio chimes,
  and a running atelier score across all six paintings.

## Run it

Static files, no build step, no network requests. Serve `game/` with any
static server, or:

```sh
node serve.ts        # http://localhost:8080
```

Hand the entry in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`,
which copies `game/` and `screenshots/` to the output and writes
`dossier.json` with the kit's `vendor/makefun-game.ts`.

## Layout

- `game/index.html`, `game/styles.css` — page and atelier styling
- `game/src/paint.js` — canvas painting helpers
- `game/src/scenes-a.js`, `game/src/scenes-b.js` — the six paintings
- `game/src/levels.js` — paintings and where their lies hide
- `game/src/audio.js` — synthesized chimes (no audio files)
- `game/src/main.js` — game state, input, markers, HUD
- `main.ts` — the hand-in program; `vendor/makefun-game.ts` — kit copy, unchanged
- `screenshots/` — real renders of the game mid-hunt

MIT licensed. All art, names and sounds are original to this entry.
