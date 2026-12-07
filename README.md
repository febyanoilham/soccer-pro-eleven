[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/febyanoilham/soccer-pro-eleven/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/febyanoilham/soccer-pro-eleven/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)

# Soccer Pro Eleven

An original soccer game for the make.fun bounty
[Make the best soccer game](https://make.fun/bounty/best-soccer-game-20261207-1600).
It runs in a desktop browser from static files, with no network
request: a night match under floodlights, two teams, a ball, a
scoreboard and a clock — and a match that can end.

## The story

Riko, striker number 10 of Bintang Kampung, plays the village final
at midnight against Elang Malam. Two minutes on the clock, one pitch,
one ball. Score more goals than the other side before the long whistle.

## How to play

The game opens on a main menu: **Start** kicks off the match,
**How to Play** explains the controls, **Exit** leaves the game.

- **Move:** arrow keys or WASD — Riko runs that way.
- **Shoot:** `Space`, or click on the pitch — the ball flies toward
  the opponents' goal (clicking aims the shot). Arrow keys held
  while shooting aim high or low.
- **Pass:** `X` — pass to the nearest teammate in the direction you face. `C` — through pass ahead of a running teammate.
- **Pause:** `P` or the Pause button. `Esc` closes Help / resumes.
- **Steal:** get close to the ball carrier and face him to win the
  ball back. A steal can succeed, but not on every touch: a failed
  try means a 1-second cooldown before that player can try again,
  and a player who just got the ball is shielded for a short moment.
  Opponents steal from you a little less often than your team wins it
  back: the AI succeeds 1 in 4 tries (25%), your team 2 in 6 (33%).
  Only the presser closes on the carrier — the rest spread out, so players never
  pile up in a crowd around the ball.
- **Auto-Chase:** press `Z` and the player you control runs at the
  ball by himself — 50% of the time he wins it, 50% he misses
  (fixed pattern, same every match). Press any movement key or `Z`
  again to take back manual control. If a teammate already has the
  ball, `Z` switches control to them instead. `Z` sits right under your
  left ring finger while your hand is on WASD. Whenever our team wins
  the ball — a steal, a loose-ball pickup, a trap — control jumps to
  the player who has it at once, so you can move him right away.
- **AI shooting:** the opponent dribbles at your goal, winds up
  for a shot (you will see his power bar fill for 0.6s), then
  shoots with power that matches his distance — far away = harder,
  close = placed. It scores sometimes, not every attack.

You attack the **right** goal (blue). Your goal is on the **left**
(red), guarded by Dedi. The opponents' keeper Gatot follows the ball.
When the 2-minute clock hits 00:00 the long whistle blows and the
full-time screen shows **WIN / DRAW / LOSE** with the final score,
plus a Restart button.

## Controls

- **Mouse:** click the pitch to shoot toward that spot; buttons for
  Shoot, Pass, Pause, Help.
- **Keyboard:** arrows / WASD move, `Space` shoot, `X` pass,
  `C` through pass, `F` super shot, `Z` auto-chase, `Tab` / `Q` / `E`
  switch player, `Shift` sprint, `P` pause, `Esc` close help,
  `?` help.
- **Staged states:** open `game/index.html?shot=1` for the menu,
  `?shot=2` for mid-match, `?shot=3` for a goal celebration, and
  `?shot=4` for the full-time result. These skip the menu so the
  screenshots always show the match.

## Files

- `main.ts` — the entrypoint. Run it with Node 22 or later; it
  copies `game/` and `screenshots/` into the output directory and
  writes `dossier.json` with the kit's `buildDossier`.
- `game/index.html` — the whole game in one self-contained file:
  inline CSS, JavaScript and SVG art, no external files.
- `screenshots/` — four staged shots at 1280×720: menu, play,
  goal, full-time win.
- `vendor/makefun-game.ts` — the kit's dossier builder, copied
  unchanged from the bounty kit. NOTE: the vendor file here was
  copied from the point-and-click bounty kit as a placeholder
  (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129);
  at submit time, re-check it against the real soccer bounty kit at
  https://make.fun/c/best-soccer-game-20261207-1600/kit and replace
  it if the kit differs.
- `LICENSE` — MIT.

## Run it

```sh
# Play in a browser:
open game/index.html

# Build the entry output (5 files + dossier.json):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running `main.ts` twice produces byte-identical output.

## License

MIT. See `LICENSE`. All art, names, dialogue and story are
original, made for this entry.
