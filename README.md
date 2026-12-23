# Jam Jar Grand Prix

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/owendeng0-ops/makefun-jam-jar-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/owendeng0-ops/makefun-jam-jar-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme)

A complete kart racer in a single HTML file, entered in make.fun's
"Make the best kart racer game" bounty ($100 shared by the top 50).
Eight karts, three laps around a sunset circuit, and one very sticky
trophy.

![Racing at sunset, lap 2 of 3](screenshots/1-race.jpg)

## The race

- **Pseudo-3D circuit** — 810 road segments with curves, crests and
  drops, rumble strips, a chequered start line under a gantry,
  grandstands, pine trees, lamps and jam-jar billboards, all drawn
  with canvas shapes. No assets, no network requests.
- **Eight named rivals** with their own colours and pace, gentle
  rubber-banding, lane wandering, kart-to-kart bumps and a live
  position tower. You start 4th, with karts to chase.
- **Items from ? boxes** — throw a jam jar at the kart ahead, drop
  soap behind you, or burn a chilli for a boost with exhaust flames.
  Trailing karts draw better items; leaders mostly get soap.
- **Full race structure** — title screen, start lights, lap counter
  with best-lap timing, chilli boost pads, drift sparks, a minimap,
  speedometer, confetti and a results table. First across the line
  after three laps wins.

## Controls

| Input | Action |
|---|---|
| ↑ / W | accelerate |
| ← → / A D | steer |
| SHIFT + steer | drift |
| SPACE | use item |
| P / R / M | pause / restart / mute |
| Mouse or touch | hold left or right half to steer, tap centre for item |

Engine and item sounds are synthesised with WebAudio and start on
your first input.

## Run it

Serve `game/` with any static server and open `index.html` in a
desktop browser — it plays offline. `main.ts` (Node 22, standard
library only) is the make.fun entry program: it copies `game/` and
`screenshots/` to `/output` and writes the judge's `dossier.json`
with the vendored library in `vendor/`. Locally:
`MAKEFUN_OUTPUT_DIR=out node main.ts`.

The screenshots are real renders of the game's own canvas code in its
staged scenes (`?shot=title|grid|race|finish`).

MIT licensed. Original idea, art and names — no commercial game was
copied in the making of this jam.
