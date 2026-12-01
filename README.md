# 5-1 Rotation Tracker

**Live site:** https://williamm066.github.io/Volleyball-rotations/

Two tabs, one job: understand a 5-1 volleyball rotation.

- **Rules explained** — a nine-step walkthrough for someone who has never
  heard of a rotation. Zones, when you rotate, the overlap rule (drag the
  players around and watch the legal area change), base positions, hiding
  the setter in serve receive, and the libero.
- **Rotation tracker** — pick a player and a rotation and follow them
  through all six: rotation zone, where to stand at the serve, and where to
  run once the ball is live.

## On your phone

Open the live site, then add it to your home screen (iPhone: Share → Add to Home Screen; Android: ⋮ → Add to Home screen). It opens like an app and works offline after the first visit.

## Using the tracker

- Pick a player and a rotation (1–6), then **We receive** or **We serve**.
- The court plays the three steps; tap a step or use **Step ›** to go through it yourself.
- Swipe left/right on the court to change rotation.
- **Everyone's moves** shows the whole team's switches.
- **Show the overlap boxes** draws each player's legal standing area, so you
  can see why the formation is allowed.
- Laptop: ← → rotation, ↑ ↓ step, Space plays.

## Using the tutorial

Next / Back, the dots to jump, or ← → on a keyboard. Your place is saved.
Step 4 is interactive: drag any player and the green box shows where they
are still allowed to stand.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | Page shell, the SVG icon sprite, the tab switcher |
| `styles.css` | The whole visual system: tokens for light and dark, every component |
| `core.js` | Lineup data, rotation maths, the overlap rule, court drawing |
| `learn.js` | The nine tutorial steps |
| `tracker.js` | The rotation tracker |
| `sw.js` | Offline cache. Bump `VERSION` whenever a file changes |
| `assets/fonts/` | Self-hosted Nunito (variable, ~75 KB). No third-party request, so the site still works offline |
| `DESIGN.md` | The design system: colour, type, spacing, components |
| `PRODUCT.md` | Who this is for and what must not change |

## Editing positions

Positions live in `core.js`: `PLAYERS` (lineup order), `RECEIVE`
(serve-receive spots, in metres: x 0–9 left to right, y 0–9 net to end
line), `PASSERS` and `BASE`. After a change, bump `VERSION` in `sw.js` so
phones load the new version.

## The overlap rule, in code

`NEIGHBOURS` in `core.js` lists which zones constrain which. `legalBox()`
turns that into the rectangle a player may stand in, given where everyone
else is; `faultsFor()` returns the rules they are breaking in plain English.
Both the tutorial and the tracker's overlap boxes use them.
