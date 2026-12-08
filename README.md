# Soccer Pro Eleven

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/febyanoilham/soccer-pro-eleven/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/febyanoilham/soccer-pro-eleven/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

Entered in [make.fun's "Make the best soccer game" bounty](https://make.fun/bounty/best-soccer-game-20261207-1600).

A fast, arcade-style soccer game in the spirit of Winning Eleven on the
PS2, with the snappy eight-direction movement of NES Soccer from 1985.
Pick two of ten original teams, play a two-minute match, and try to
outscore the other side before the final whistle.

Repository: `soccer-pro-eleven`

## How to play

Open `game/index.html` in a desktop browser. No download, no install,
no network connection — the whole game is one static page.

1. From the main menu choose **Exhibition Match**.
2. Pick your HOME team from the ten teams, then pick the AWAY opponent.
3. The match lasts 2 minutes. The team that scores more goals wins.

The pitch, both goals, both teams, the ball, the scoreboard and the
clock all fit on one screen, so you can always see the whole game.

## The teams

Ten original teams, each with its own kit colours and its own speed
and power ratings:

- Bintang Kampung
- Elang Malam
- Garuda Senja
- Macan Lor
- Naga Biru
- Singa Selatan
- Rajawali Putih
- Harimau Api
- Pelangi FC
- Badai Timur

The default match is Bintang Kampung (red, home, attacking right)
against Elang Malam (dark blue, away, attacking left). Every team
plays a 4-4-2 formation.

## Controls

| Key | Action |
| --- | --- |
| WASD or Arrow keys | Move the controlled player |
| Space (hold, then release) | Shoot — hold longer to charge more power |
| X | Short pass to the nearest teammate in the direction you face |
| C | Through pass ahead of a running teammate |
| Shift (hold) | Sprint (drains stamina, refills while you walk) |
| F | Super Shot, only when the Skill Bar is full |
| Z | Auto-Chase — the controlled player runs at the ball himself |
| Tab / Q / E | Switch to another player |
| P | Pause |
| ? | How to Play |
| Esc | Close panels |

There are also on-screen buttons for Shoot, Pass, Through, Super,
Switch, Auto-Chase, Pause and How to Play, and you can click a
teammate on the pitch to switch control to him. A small radar in the
corner shows both teams and the ball, and a marker arrow floats above
the player you control.

## Skill Bar and Super Shot

The gold Skill Bar in the HUD fills when you complete a pass, dribble
or sprint with the ball, and when you win the ball back. When it
reaches 100%, press F with the ball at your feet for a Super Shot:
the ball catches fire, leaves a flame trail, the screen shakes, and
the shot flies much faster and harder than a normal one.

Super Shots score on a fixed pattern: 7 out of 10 go in and 3 are
saved by the goalkeeper. The keeper can also save one if he is
already standing on the ball's line. After a Super Shot the Skill Bar
resets to 0.

## Stealing the ball fairly

Stealing is a real contest, not an instant win on contact. A defender
has to be close to the ball carrier, facing him, and past the
carrier's shield — and even then only some attempts succeed, on a
fixed pattern, so every match plays out the same way.

The balance is deliberately tilted in your favour: the AI succeeds 1 in 4 tries (25%), your team 2 in 6 (33%). After a failed try a defender must wait out a 1-second cooldown before trying again, and a player who has just won the ball is shielded for a short moment so he is not robbed on his first touch.

Only the nearest presser closes in on the carrier; the other players
hold their shape and keep their distance, so the game never turns
into a crowded brawl around the ball.

## The goalkeeper

The keeper stays on his line, shades toward the ball, and dives at a
shot's predicted crossing point. When he catches the ball he holds it
for a moment and then throws it out to the most open teammate, never
across the whole pitch. A slow ball rolling past a player is trapped
at his feet, so passes and goal kicks are picked up cleanly.

The AI also shoots: its carrier dribbles toward your goal, winds up
for a moment with a power bar above his head, and then shoots with
the same power range as your own shots.

## Match flow

- The clock runs for 2 minutes (120 seconds).
- A goal shows a GOAL! banner and a short celebration, then play
  restarts from kick-off.
- At full time the result screen shows the final score and
  WIN / DRAW / LOSE, with a Restart button for another match.
- A commentator line at the bottom of the screen reacts to passes,
  goals and saves.

## Determinism

The game uses no randomness and no clock in its gameplay: every
pattern — the Super Shot goals, the steal chances, the AI shots —
comes from fixed sequences, so the same inputs always produce the
same match.

## Files

- `game/index.html` — the whole game (HTML, CSS and JavaScript in one page)
- `main.ts` — the entry program: copies the game and the screenshots
  into the output directory and writes `dossier.json`
- `screenshots/` — four renders of the game: menu, mid-match, goal
  celebration, and the full-time result
- `vendor/makefun-game.ts` — the make.fun dossier library
