[![best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zhukaichen007/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zhukaichen007/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# Twinlight Atelier — a spot-the-difference game

Five pairs of twin pictures hang in a little night atelier, and every
twin hides seven quiet differences: a gull that flew off, a clock that
jumped two hours, an owl that closed its eyes. Find them all before
the light runs out.

- **Five hand-painted scenes, 35 differences:** Harbor at Dawn, the
  Mira & Crumb Bakery, the Moonlit Garden, Pine Camp and Market
  Morning. Each picture is painted twice by the same code — once true,
  once with its seven differences switched on — so every change is
  really there to be seen: colours swapped, flags dropped, lanterns
  unlit, prices rewritten.
- **A mirrored lens:** wherever you point on one picture, a ring
  answers at the same spot on its twin, so your eye compares instead
  of remembering. Found differences are ringed in gold on both panels
  with a green tick, and a big **N TO GO** counter plus a column of
  pips between the panels always says how many still hide.
- **Pressure you can feel:** each scene's light drains on a timer
  (150s down to 110s as the pictures get busier). A wrong click costs
  a heart and five seconds — three hearts a scene — while quick finds
  chain a combo worth +25 a link. Three hints per scene make a dashed
  glimmer gather over a hiding difference, for 150 points.
- **Feel:** gold rings pop with a burst of sparks, a pentatonic chime
  climbs one rung per find, the frame shakes on a mistake, the last
  ten seconds tick, and every cleared picture earns stars, a time
  bonus and a named next scene. Solve all five for a final score and
  a title, from Cheerful Wanderer to Master of Twins.

## How to run it

Serve `game/` with any static HTTP server and open `game/index.html`
in desktop Chrome. No build step, no network request.

```sh
node serve.ts
# open http://localhost:8080
```

## Controls

| Input | Action |
| --- | --- |
| Click either picture | Mark a difference there |
| Arrow keys + Enter / Space | Move the lens, mark with the keyboard |
| H or Hint button | Glimmer hint (−150, three per scene) |
| P / Esc | Pause |
| R | Restart the scene |
| M | Mute |
| Enter / Space or click | Start, next picture, retry |
