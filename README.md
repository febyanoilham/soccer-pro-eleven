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
at midnight against Elang Malam. The clock (1, 2 or 3 minutes — you
pick it on the team screen), one pitch, one ball. Score more goals
than the other side before the long whistle.

## Match setup

On the team-select screen, before the match starts, you pick the
**match length** (1, 2 or 3 minutes — 2 is the default) and the
**difficulty**:

- **Amateur** — a gentle match: the AI shoots every 5 seconds, the
  keeper covers less of the goal (12px catch radius), the AI steals
  1 in 6.
- **Pro** — the balanced match: the AI shoots every 3 seconds, the
  keeper covers his zone (16px), the AI steals 1 in 4. This is the
  behaviour the game had before the setup was added.
- **Legend** — a hard match: the AI shoots every 2 seconds, the
  keeper covers more of the goal (20px), the AI steals 1 in 3.

The settings stay for the next match too (Play Again keeps them), and
they only change the AI shot interval, the keeper catch radius and
the AI steal pattern — never the match flow.

## Penalty shootout

If a match ends in a draw, the result screen offers a **penalty
shootout**: best of 5 kicks each, then sudden death if it is still
level. On your kick, aim left / centre / right and press `Space` to
shoot — the keeper dives to one side on a fixed pattern, and he saves
it only if he dives to the same side you aimed at, so beat him by
aiming where he is not. Every 5th kick of a team aimed at a corner
flies wild over the bar! On their kick, pick where your keeper dives,
then press `Space` to let them shoot. The #10 forward takes every
penalty for his team, like a real final. The shootout is decided by
the same keeper-save geometry as the match (16px catch radius on
Pro), so a dive to the aim's side saves it and any other dive lets
it in.

## Practice Penalties

From the main menu, **Practice Penalties** is the same shootout
machinery with no match behind it: just you against the keeper, kick
after kick, with no rounds, no sudden death and no winner. The tally
is goals from kicks plus your best scoring streak. The keeper dives
on the same fixed pattern (by kick number), so practising teaches you
the pattern: aim where he is not. `Esc` or Quit goes back to the
menu.

## Village Cup

From the main menu, **Village Cup** is a knockout tournament: 8
teams, 3 rounds (Quarter-Final, Semi-Final, Final). Pick your team,
then win three ties to lift the cup. Your tie is always the first
one in the round, marked with a yellow border in the bracket; your
Quarter-Final opponent is the next team after yours by index, and
the two teams left out sit this cup out. The other ties are not
played: the stronger team wins them (higher power, 2-0, or 2-1 when
the powers are close) — fixed, no randomness. A draw in your tie
goes to the penalty shootout, and the shootout winner takes the tie.
Lose one tie and you are out, but the bracket still crowns a
champion without you.

## Match report

When a match ends, the result screen shows the **match report**:
shots, saves, steals and possession for each team. A shot is any
attempt at goal (a normal shot, a charged shot, a click-to-shoot,
or the AI's wind-up shot); a pass or a goal kick is not a shot.
Possession is each team's share of the time the ball was owned — a
loose ball counts for neither side. The report is also shown on the
cup screen after each tie, for the tie that was just played.

## Teams

Ten original village teams, each with a captain, a speed and a
power (both as a multiplier on the base). The power also decides the
simulated ties in the Village Cup — the stronger team wins.

- **Bintang Kampung** — captain Riko (#10), speed 1.00, power 1.00
- **Elang Malam** — captain Raka, speed 1.02, power 1.01
- **Garuda Senja** — captain Bima, speed 0.98, power 1.03
- **Macan Lor** — captain Cakra, speed 1.04, power 0.98
- **Naga Biru** — captain Agus, speed 0.97, power 1.02
- **Singa Selatan** — captain Budi, speed 1.01, power 1.00
- **Rajawali Putih** — captain Dedi, speed 0.99, power 0.99
- **Harimau Api** — captain Gatot, speed 1.03, power 1.02
- **Pelangi FC** — captain Fajar, speed 0.96, power 0.97
- **Badai Timur** — captain Eko, speed 1.05, power 1.04

## Tips

- Aim for the corners — a straight shot at the keeper gets saved.
- Pass to the open man: the AI marks the ball carrier, so a quick
  pass beats the press.
- Use `Z` (Auto-Chase) when you are far from the ball — it runs for
  you and wins it half the time.
- Hold `Shift` to sprint, but watch your stamina: a tired player
  slows down.
- Fill the skill bar with dribbles and passes, then press `F` for a
  Super Shot (70% goal chance).
- On Amateur, the AI shoots rarely — learn the controls there, then
  move up to Pro.
- In a shootout, watch the count: every 5th kick aimed at a corner
  flies wild.
- In the Village Cup, win three ties — a draw goes to penalties, so
  practice them first.
- Watch the keeper: he follows the ball, so a quick change of
  direction opens a corner.
- The through pass (`C`) beats a high press — play it ahead of a
  running teammate.
- After a save, the keeper throws it out — be ready to press the
  receiver.
- A draw is not the end: the shootout is winnable — learn the
  keeper's dive pattern in Practice.

## Match events feed

The last 5 big moments (goals, saves, steals, shootout kicks, full
time) are shown live at the top-right of the pitch, with the match
minute, newest first. The feed is text, so a screenshot tells the
story of the match even without the commentary. A new match clears
the feed.

## Determinism

The game uses no random numbers anywhere (`Math.random` does not
appear in the code). Every pattern is fixed: the steal patterns, the
auto-chase pattern, the super-shot pattern, the shootout dive and
aim patterns, the wild-kick rule, and the simulated cup ties. The
same inputs always produce the same match, which is why the tests
can drive the real game code in a VM and assert exact scores. The
commentary lines rotate by goal number, and the cup bracket is built
from the teams' power, so replays are reproducible.

## How the AI works

Every player has a job: 1 player chases the ball (chaser), 1-2
teammates open up space for a pass (support), the rest return to the
4-4-2 formation / hold their zone. When defending: 1 player presses
the ball, 1-2 players mark opponents and cut the passing lanes, the
goalkeeper stays on the goal line following the ball. Players keep
their distance — only the presser closes on the ball carrier, the
rest spread out, so it never turns into a crowded brawl.

The AI carrier dribbles at your goal, winds up for a shot (you will
see his power bar fill for 0.6s), then shoots with power that
matches his distance — far away = harder, close = placed. The
goalkeeper predicts where a shot will cross the line and dives if it
is within his catch radius (16px on Pro); a placed shot 30-60px away
beats him. Everything is deterministic: fixed patterns, no random
numbers anywhere, so the same match always plays out the same way
from the same inputs.

## How to play

The game opens on a main menu: **Start** kicks off the match,
**How to Play** explains the controls, **Practice Penalties** lets
you take penalties again and again against the keeper, **Village
Cup** starts a knockout tournament, **Exit** leaves the game.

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
When the clock hits 00:00 the long whistle blows and the
full-time screen shows **WIN / DRAW / LOSE** with the final score,
plus a Restart button. A draw offers the penalty shootout; a cup tie
goes to the cup bracket instead.

## Controls

- **Mouse:** click the pitch to shoot toward that spot; buttons for
  Shoot, Pass, Pause, Help.
- **Keyboard:** arrows / WASD move, `Space` shoot, `X` pass,
  `C` through pass, `F` super shot, `Z` auto-chase, `Tab` / `Q` / `E`
  switch player, `Shift` sprint, `P` pause, `Esc` close help,
  `?` help.
- **Shootout / practice:** `←` / `→` aim or dive, `↑` / `↓` centre,
  `Space` kick or next, `Esc` quit.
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
  unchanged from the bounty kit. It was verified byte-identical
  (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129)
  against the real soccer bounty kit at
  https://make.fun/c/best-soccer-game-20261207-1600/kit, so no
  replacement was needed.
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
