# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Club volleyball players who are new to the 5-1 system — people who have been
told "you're outside hitter, rotation 3" and do not yet know what that means —
and the coaches who teach them. Both groups reach it on a phone: at practice,
standing in a gym between drills, and at home working through it properly.

## Product Purpose

Answer two questions for one named player: *what are the rules that govern
where I stand*, and *where exactly do I stand in each of the six rotations*.
Success is a player who can walk onto court in any rotation and know their spot
without asking, and a coach who can explain overlap without drawing on a
whiteboard.

## Positioning

Rotation resources are almost always static cheat-sheet diagrams or long
videos. This one is per-player and interactive: you select your own position
and it plays your three moments — rotation zone, where you stand at the serve,
where you run once the ball is live — through all six rotations. The overlap
rule is not described in prose but modelled: the legal standing area is
computed from each player's neighbours and drawn on the court, and the user can
drag a player out of it and read back which rule broke.

## Operating Context

- Phone at practice: standing, one hand, bright gym light, roughly twenty
  seconds of attention between drills. Glanceability is the binding constraint.
- Phone at home: unhurried, working through the nine tutorial steps in order.
- Installed to the home screen as a PWA and used offline after the first visit.
- Hosted as a static site on GitHub Pages.

## Capabilities and Constraints

- Two tabs: **Rules explained** (a nine-step tutorial) and **Rotation tracker**
  (follow one player through rotations 1–6, receiving or serving).
- Covers the 5-1 system with six players. The tracker's lineup passes with
  three players and no libero; the libero is taught as a concept only.
- Static site, no build step, no dependencies. Plain HTML/CSS/JS served from
  the repository root.
- A service worker caches the asset list for offline use. `VERSION` in `sw.js`
  must be bumped whenever a file changes, or phones keep the old copy.
- Light and dark colour schemes are both supported and follow the device.
- `localStorage` remembers the selected tab, tutorial step, player, rotation
  and scenario between visits.
- Court geometry is shared: x 0–9 left to right, y 0–9 net to end line, with
  `core.js` owning the rotation maths and the overlap rule.
- **Undecided:** whether webfont files may be committed to the repository. The
  user confirmed GitHub Pages hosting but did not answer the font question
  directly.

## Brand Commitments

Name: "5-1 Rotation Tracker". Existing installed-app icons (`icon.svg`,
`icon-192.png`, `icon-512.png`) and the manifest's app name.

## Evidence on Hand

Real serve-receive and base positions for all six rotations, and a working
implementation of the overlap rule (`NEIGHBOURS`, `legalBox`, `faultsFor` in
`core.js`). No usage figures, testimonials, team endorsements or download
counts exist — do not invent any.

## Product Principles

1. **One player at a time.** The user's own position is the subject; the other
   five are context.
2. **Model the rule, don't recite it.** Anything that can be computed and drawn
   on the court beats a sentence describing it.
3. **Readable at arm's length in a bright gym.** Contrast and size are decided
   by the worst viewing condition, not the best.
4. **No build step, no network.** Everything ships as plain files that work
   offline.

## Accessibility & Inclusion

Keyboard operation is already supported throughout (arrow keys for rotation and
step, Space to play, Enter/Space on zones). Reduced-motion is honoured. Both
colour schemes must keep text and court markings legible.
