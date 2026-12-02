---
name: 5-1 Rotation Tracker
description: A warm-paper volleyball teaching app where one orange marks everything you can touch, split into a fill and a text value.
world: "digital-design-canon-warm-consumer-app-surface"
colors:
  ground: "#FFF4E6"
  card: "#FFFFFF"
  surface: "#F7EBDD"
  surface-2: "#F1E2CF"
  seg-on: "#FFFFFF"
  border: "#E7DACB"
  border-strong: "#D9C7B0"
  ink: "#2B241F"
  ink-2: "#6F625A"
  ink-3: "#8A7A6D"
  action: "#FF6A3D"
  action-text: "#9E4A10"
  action-ink: "#3D1C0C"
  action-soft: "#FFE1C6"
  ok: "#1F7A52"
  ok-soft: "#DCEFE4"
  ok-field: "#8FF0D4"
  ok-edge: "#0E6E46"
  bad: "#B01E3C"
  bad-ink: "#FFFFFF"
  bad-soft: "#FAD2D8"
  bad-field: "#FF8FA8"
  bad-edge: "#8E1B32"
  free: "#F6E9D8"
  court: "#E0C19B"
  court-line: "#FFFFFF"
  court-num: "#6E4F2E"
  net: "#2B241F"
typography:
  display:
    fontFamily: "Nunito, ui-rounded, SF Pro Rounded, Segoe UI Variable Display, Segoe UI, system-ui, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.024em"
  title:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "18px"
    fontWeight: 700
    letterSpacing: "-0.014em"
  body:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  micro:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
  numeral:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "18px"
    fontWeight: 800
    fontFeature: "tnum 1"
  verdict:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: "11px"
    fontWeight: 800
    letterSpacing: "0.04em"
rounded:
  box: "7px"
  inner: "9px"
  control: "12px"
  chip: "13px"
  card: "18px"
  pill: "99px"
spacing:
  hair: "3px"
  tight: "6px"
  snug: "9px"
  inner: "12px"
  stack: "14px"
  card: "16px"
components:
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 15px"
    height: "42px"
  button-hover:
    backgroundColor: "{colors.surface-2}"
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 15px"
    height: "42px"
  button-icon:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0"
    width: "42px"
    height: "42px"
  link-like:
    textColor: "{colors.action-text}"
    typography: "{typography.label}"
  position-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "9px 5px 8px"
  position-chip-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
  rotation-key:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.control}"
    height: "42px"
  rotation-key-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
  segment:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "{spacing.hair}"
  segment-option:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.inner}"
    height: "36px"
  segment-option-selected:
    backgroundColor: "{colors.seg-on}"
    textColor: "{colors.action-text}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
  chip-fault:
    backgroundColor: "{colors.bad-soft}"
    textColor: "{colors.bad}"
  chip-fault-selected:
    backgroundColor: "{colors.bad}"
    textColor: "{colors.bad-ink}"
  step:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 13px"
  step-current:
    backgroundColor: "{colors.action-soft}"
    textColor: "{colors.action-text}"
  step-number:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    size: "26px"
  map-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "7px 5px 8px"
  map-tile-selected:
    backgroundColor: "{colors.action-soft}"
    textColor: "{colors.action-text}"
  checkbox:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.box}"
    size: "22px"
  checkbox-checked:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
  tab:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "7px 4px 6px"
  tab-selected:
    backgroundColor: "{colors.action-soft}"
    textColor: "{colors.action-text}"
  callout:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "11px 13px"
  pill:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  pill-front-row:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
  pill-serving:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
  verdict-legal:
    backgroundColor: "{colors.ok-soft}"
    textColor: "{colors.ok}"
    typography: "{typography.verdict}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  verdict-fault:
    backgroundColor: "{colors.bad-soft}"
    textColor: "{colors.bad}"
---

# Design System: 5-1 Rotation Tracker

## Overview

**Creative North Star: "The Coach's Warm Clipboard"**

This is a teaching surface, not a scoreboard. The whole app sits on warm tinted
paper (#FFF4E6) and stacks white cards on it, each with a hairline border and a
soft diffuse lift. It deliberately refuses the sports-app default — dark screen,
neon accents, scoreboard voice — because its reader is a nervous beginner
standing in a bright gym, not a fan watching a highlight reel.

The system's colour logic is one sentence: colour means you can touch it. One
hue, action orange, appears anywhere in the chrome, and only on things that are
pressable, selected or live. But that hue ships as three tokens, not one,
because a 4.5:1 reading on warm paper, an orange fill, and the label that sits
on that fill cannot be the same value: `{colors.action}` (#FF6A3D) is the fill,
`{colors.action-ink}` (#3D1C0C) is the deep warm brown that reads on it at
5.39:1, and `{colors.action-text}` (#9E4A10) carries every orange word, stroke
and focus ring on paper. Everything else is paper, white card and three warm
inks. Because the accent is rationed, a beginner can scan a card and know
instantly what answers to a finger.

Density is compact and thumb-first, built on one six-step type ramp — 11, 13,
15, 18, 21, 25px at roughly 1.18 between steps — with every size in the
stylesheet reading from a token and no literal px sizes left in CSS. There are
no colour literals left in CSS either: every hex and rgba in `styles.css` is
inside the two `:root` token blocks, and every rule paints with `var()` or a
`color-mix()` of two tokens. One rounded humanist family, self-hosted variable
Nunito at weights 400–900, carries display, body and the numerals on the court;
there is no second family and no icon font. Icons are drawn SVG from a single
sprite at one stroke weight. Court state is the one place a second and third hue
are allowed, because a mint legal field and a pink fault field have to lift off
tan.

**Key Characteristics:**
- Warm paper ground, white cards, three warm inks, exactly one chrome accent hue
- Orange is a semantic, not a decoration: pressable, selected or live
- The accent splits by job: a fill, the ink that reads on that fill, and a contrast-cleared text token
- Every colour in the stylesheet is a token — no hex, no rgba, no literal black outside the two `:root` blocks
- Hairline border on every card, plus the system's one soft shadow; nothing inside a card lifts
- One six-step type ramp (11/13/15/18/21/25px), every CSS size tokenised
- One rounded humanist family (Nunito 400–900), self-hosted, tabular numerals on every figure
- Drawn SVG icons from one sprite at 2px stroke; no icon font, no glyph icons
- Pressable rows carry their affordance at rest, not on hover — the device is a phone
- The overlap rule is drawn as near-opaque mint/pink fields under the court lines, never described in chrome colour
- The action voice and the fault voice are held apart in hue: warm amber against cool crimson
- Light and dark are a full token swap; both follow the device

## Colors

A warm tan-and-paper neutral field with one accent hue in three values, plus a
semantic green/crimson pair that exists to draw the overlap rule on court.

### Primary
- **Action Orange** (`{colors.action}`): The fill. It backs the primary button, the selected position chip, the chosen rotation key, the checked toggle, the selected tutorial chip, the serving pill, the current progress dot, the user's own token on court, the drawn movement lines and arrowheads, and the selection highlight. Wherever it appears, action ink sits on top of it.
- **Action Text** (`{colors.action-text}`): The reading value, a burnt amber-brown. Every orange *word* is this, not the fill: the active tab's label and icon, the selected segment's label, the selected map tile's label, the current step's chevron, the in-card link, the waypoint and target rings and their figures, the dashed rotation-zone box, the selected zone-hit outline, and the `:focus-visible` ring. It exists because the fill value does not clear 4.5:1 on warm paper, and it sits a deliberate distance in hue from the fault voice. In dark both the fill and the text token converge on #FF8056, where the lighter value already clears on a deep brown ground.
- **Action Ink** (`{colors.action-ink}`): The type, tick and token label that sit on action orange. It is a deep warm brown, not white: white on #FF6A3D measures 2.84:1 and fails the floor on the app's primary control, where this value measures 5.39:1.
- **Action Wash** (`{colors.action-soft}`): The faintest orange tint, used where something is current but not pressed-down — the active tab's pad, the current tutorial step row, the selected rotation tile in the map, the current row of the cheat-sheet table.

### Secondary
- **Legal Green** (`{colors.ok}`) with **Legal Wash** (`{colors.ok-soft}`): The verdict badge when a position is overlap-legal.
- **Mint Legal Field** (`{colors.ok-field}`) and **Legal Edge** (`{colors.ok-edge}`): The fill and dashed stroke of the computed legal standing box on the court SVG. A cool blue-leaning mint, kept a separate pair from Legal Green because it sits on tan court fill at near-full opacity and must lift off it.

### Tertiary
- **Fault Crimson** (`{colors.bad}`) with **Fault Wash** (`{colors.bad-soft}`): The verdict badge, the fault chip and a faulting token's tag. A cool crimson, chosen so the fault voice cannot be mistaken for the warm action voice.
- **Fault Ink** (`{colors.bad-ink}`): The label that sits on a fault fill — a faulting player's token figure and the pressed fault chip. White in light, a near-black plum in dark.
- **Pink Fault Field** (`{colors.bad-field}`) and **Fault Edge** (`{colors.bad-edge}`): The fill and tighter dashed stroke of the legal box once it is violated. The field value is the one token that is identical in both schemes, because it has to read on tan either way.

### Neutral
- **Warm Ground** (`{colors.ground}`): The page behind everything, and the light-scheme `theme-color`.
- **Card White** (`{colors.card}`): Every card, the step number disc, the checkbox well, the map tile's inactive zone squares, and the resting fill of a player token.
- **Segment On** (`{colors.seg-on}`): The selected half of a segment control, and only that. It equals card white in light; in dark it is a lifted #3F3129 rather than the card value, so the thumb reads as raised against the track instead of punched out of it.
- **Surface Tint** (`{colors.surface}`) and **Surface Tint Pressed** (`{colors.surface-2}`): The resting state of every control — buttons, position chips, rotation keys, segment track, tutorial chips, step rows, map tiles, callouts — with the darker step as hover. Surface-2 also backs the progress dot at rest and both neutral cheat-sheet pills.
- **Hairline** (`{colors.border}`) and **Strong Hairline** (`{colors.border-strong}`): Card and table rules at 1px, and the step numeral's and map tile's 1.5px edge; the stronger value draws the unchecked checkbox edge, the front-row pill's outline, the resting token stroke, bullet dots and scrollbar thumbs.
- **Ink** (`{colors.ink}`), **Warm Secondary Ink** (`{colors.ink-2}`), **Muted Ink** (`{colors.ink-3}`): Headings and primary copy; captions, notes, role lines, inactive tab and segment labels, and the court's own `3 m line` / `end line` / `NET · OPPONENT` labels; and — for ink-3 only — the resting step chevron, ghost paths, ghost arrowheads and the mini-map net line. Ink is also the darkening agent in the primary button's hover mix, which is why that hover lifts in dark instead of going muddier.
- **Court Surround** (`{colors.free}`), **Court Tan** (`{colors.court}`), **Court Line** (`{colors.court-line}`), **Court Numeral** (`{colors.court-num}`), **Net** (`{colors.net}`): The court drawing's own five-token set. The court numeral is a deep saddle brown that reads against tan at numeral weight; the opponent's half reuses Court Tan at 45% opacity.

### Position colours

Each playing role owns a colour. This is a data-series job, not an accent job:
it says *which position a player plays*, and it is the one colour family that is
not about affordance. Both middles are red and both outsides green, because they
are the same role.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--role-s` | `#1757B8` | `#7FB2F7` | Setter |
| `--role-mb` | `#B82822` | `#F4786F` | Middle blocker |
| `--role-oh` | `#15703C` | `#5ECB8E` | Outside hitter |
| `--role-opp` | `#7A3BB8` | `#BF93F2` | Opposite |
| `--role-ink` | `#FFFFFF` | `#1A120E` | Type on any role fill |

Light values clear 4.5:1 twice over: as type on the chip surface, and as a fill
under `--role-ink`.

**The Colour-Is-Identity, Ring-Is-State Rule.** A player's fill says who they
are and never changes with what they are doing. State rides as a ring instead:
a solid `--ink` ring for the player you are following, a light `--card` ring for
whoever is passing this ball, a dashed `--ink` ring for a player out of
rotation, and a dashed outline with no fill for the libero. The one exception is
a fault, which also takes the `--bad` fill, because being illegal has to be
visible before the role is — the dashed ring is what keeps it apart from a
healthy middle, whose red sits close to the fault colour once dark mode lightens
both.

### Dark scheme

Dark is a full token swap under `prefers-color-scheme: dark`, not a filter. The
ground goes to a deep warm brown (#1B1512), cards to #271F1A, surfaces to
#312720 / #42352C with the segment thumb at #3F3129, borders to #3D3129 /
#584838, and the ink ramp inverts to #F6ECE2 / #BCA897 / #A89686. The accent's
fill and text tokens collapse to one lightened value (#FF8056 for both) and its
ink darkens to #241510 so the contrast polarity flips with it; the wash becomes
a dark #4A2A1D. The semantics lighten and keep their hue separation — ok
#5CC894, bad #FF7D9A on a #4A1C28 wash with #2A0E15 ink and a #3A0C18 edge —
while the court fields stay bright (#7BE8C4, #FF8FA8) against a darkened court
(#4A3A2B) with a warm off-white line (#F0E2D0) and a lightened numeral
(#C2A17A). Both shadows restate in pure black at higher alpha.

### Named Rules

**The Split Orange Rule.** The accent is three tokens with one job each.
`{colors.action}` is a fill and is never read as type. `{colors.action-ink}` is
the only thing that sits on that fill. `{colors.action-text}` is for type,
strokes and the focus ring on paper and never backs anything. The audit test:
if a reader has to read it *against paper*, it is action-text; if it is a
pressable surface, it is action and its label is action-ink. Never put the fill
value on a word, and never put white on the fill — it measures 2.84:1.

**The Touchable Orange Rule.** Orange in any of its values appears only on
something that is pressable, selected or live. If an element cannot be touched
and is not the current selection, it has no orange in it — not as a border, not
as a label, not as a decorative mark. The audit test: point at any orange pixel
and name the tap it belongs to.

**The Warm-Against-Cool Rule.** The action voice and the fault voice are held
apart in hue, not just in lightness. `{colors.action-text}` is a warm burnt
amber (oklch hue 49) and `{colors.bad}` is a cool crimson (oklch hue 17) —
roughly 36° apart, one warm and one cool, so that in an app whose whole lesson
is legal versus fault the two can never be read as the same red. The washes
carry the same split: the current-state wash (`{colors.action-soft}`, #FFE1C6)
is a warm butterscotch and the fault wash (`{colors.bad-soft}`, #FAD2D8) a cool
rose. Any new tint or semantic hue is checked against both before it ships.

**The Contrast-Floor Rule.** A label and the surface it sits on clear 4.5:1 at
text size, and the primary control is checked first, not last. That rule is why
the accent has a separate ink token at all: the pairing that failed was white on
the primary button. A new filled control either reuses an existing fill/ink pair
or ships its own measured ink token.

**The Two-Field Rule.** Mint and pink belong to the court SVG and nothing else.
The legal box and the fault box may carry them; chrome may not. Chrome's
semantic voice is the verdict badge's green or crimson wash, at badge size only.

**The One-Accent Rule.** There is no secondary brand hue. If a new surface needs
another colour to make a distinction, the distinction is wrong — use the surface
tints, the ink ramp or the hairline instead.

**The Every-Colour-Is-A-Token Rule.** `styles.css` contains no colour literal
outside the two `:root` blocks — no hex, no `rgba()`, not even a `#000` inside a
`color-mix()`. The primary button's hover mixes toward `{colors.ink}`, which is
what makes it darken in light and lift in dark. The audit test: grep the
stylesheet for `#` and for `rgb`; every hit is a token declaration.

## Typography

**Display Font:** Nunito (self-hosted variable woff2, weights 400–900), with
`ui-rounded`, `SF Pro Rounded`, `Segoe UI Variable Display`, `Segoe UI`,
`system-ui`, sans-serif behind it.
**Body Font:** the same family. There is no second family.

**Character:** Rounded humanist and plainly friendly — the terminals are soft,
the counters are open, and at 800 weight it still reads as a coach's voice
rather than a brand headline. Two files split latin from latin-ext by
`unicode-range`, the latin file is preloaded, and `font-display: swap` keeps
first paint honest offline.

### Hierarchy
- **Display** (800, 25px, 1.1, -0.022em): the app title in the top bar. One per page.
- **Headline** (800, 21px, 1.15, -0.024em): the tutorial step title. The only headline on a tutorial card.
- **Title** (700, 18px, -0.014em): every card heading and section header. The rotation keys reuse this step at 800 as tabular numerals.
- **Body** (500, 15px, 1.5): default page text, the tutorial lead (1.55, max 68ch), and the step row's own heading at 700/1.35. Body weight is 500, not 400 — the ground is tinted and 400 goes thin on it.
- **Label** (700, 15px, -0.01em): button text, and the position chip's name at 800/1.2.
- **Micro** (600, 13px, 1.5): notes, captions, callouts, tutorial points, section sub-labels, the step counter, the live readout under the title, tab labels at 700, segment and chip labels at 700, the step row's body text, and the cheat-sheet table body.
- **Verdict / Fine print** (800, 11px, 0.04em, uppercase for the badge): the LEGAL / FAULT badge. The same 11px step, un-uppercased, carries the position chip's role line, the map tile's R-label, table headers and the cheat-sheet pills.

### Named Rules

**The Six-Step Ramp Rule.** The ramp is six tokens and nothing else: 11, 13, 15,
18, 21, 25px, roughly 1.18 apart, declared as `--t-1` through `--t-6`. Every
font-size in the stylesheet references one of them; there is not a single literal
px font-size left in CSS, and a new size means picking a step, never inventing
one between two.

**The Two Coordinate Spaces Rule.** Text drawn inside the court SVG is sized in
drawing units, not CSS pixels, and has its own short scale: 22 for the zone
numerals, 12 for a player token's label, 11 for everything else (tags,
waypoints, targets, the `NET · OPPONENT` and line labels). Never reach for a
`--t-*` token inside the court, and never add a fourth drawing-unit size.

**The Tabular Figure Rule.** Every zone number, rotation number, step counter,
table figure and court numeral is set with `font-variant-numeric: tabular-nums`
and `font-feature-settings: "tnum" 1`. Figures that change in place must not
shift the layout under a thumb.

**The One Family Rule.** Nunito carries display, body, table, court numerals and
SVG labels alike. Never introduce a second family, and never a monospace face
for figures — tabular Nunito already solves it.

**The Uppercase Reserve Rule.** `text-transform: uppercase` with letter-spacing
appears on exactly one selector, the verdict badge. The court's map-style
`NET · OPPONENT` label is set in caps as copy with a 2-unit tracking attribute.
No headline, card title or label is ever uppercased.

## Layout

One centred column, `max-width: 1120px`, with a 14px vertical rhythm between
cards and a 14px gutter honouring `env(safe-area-inset-*)` on every side. The
body reserves `--bar-h` (66px) of bottom padding for the fixed tab bar plus the
device's own safe-area inset.

Inside a card the rhythm tightens: 16px padding, 12px between child blocks, 9px
inside a stack of controls or tutorial points, 5–8px between the items of a grid
row, 3px for a segment control's inset track.

Three breakpoints, all `min-width`:
- **480px** — section headers go from stacked to a baseline-aligned row; the rotation row and scenario segment sit side by side at 1.45fr / 1fr.
- **560px** — the position roster goes from 3 columns to all 6 across.
- **900px** — the content splits into 1.12fr / 1fr with the right column sticky at `top: 76px`, and the tab bar leaves the bottom for a sticky top bar (`order: -1`), its tabs turned into centred rows at 18px side padding. Label size does not change with it; the ramp step is the same at both ends.

The court is a full-width SVG capped at 520px, centred, with its own coordinate
space (40 units per metre, x 0–9 left to right, y 0–9 net to end line) so the
same drawing code serves both tabs.

### Named Rules

**The Thumb-Bar Rule.** Navigation lives at the bottom within thumb reach on
phones and moves to a sticky top bar above 900px, where bottom-anchored
navigation would be wrong. The bar never duplicates itself across both ends.

**The Never-Nested Card Rule.** Cards do not nest. A grouping inside a card is a
surface-tinted block at the 12px control radius — a step row, a callout, a map
tile — never a second bordered white card.

**The Layered Court Rule.** Every court drawing is built in a fixed order:
surround, opponent half, inner court, then a *back* layer for highlights, then
the zone numerals, then the court lines, the net and its labels, then a *front*
layer for tokens and paths. Highlights — the rotation zone, the legal box — go
into the back layer, so the lines and numerals stay on top of them. That order
is what lets a highlight be near-opaque without erasing the court it explains.

## Elevation & Depth

The system separates by hairline first and uses exactly two shadows, each with
one owner. Every card carries a 1px `{colors.border}` *and* the full soft shadow;
that is the only elevated surface in the app. The one other shadow, the shallow
hairline value, belongs to the selected half of a segment control, which has to
lift a pale thumb off a tinted track. Depth elsewhere is tonal: ground → surface
tint → card white, with the ink ramp reinforcing the order. The system has no
hard offset shadow anywhere; both values are soft and diffuse.

### Shadow Vocabulary
- **Card shadow** (`box-shadow: 0 1px 2px rgba(43,36,31,.05), 0 8px 20px -10px rgba(43,36,31,.18)`; dark `0 1px 2px rgba(0,0,0,.3), 0 8px 20px -10px rgba(0,0,0,.6)`): a tight contact shadow plus a wide, deeply inset ambient one. Used on `.card` and nothing else.
- **Hairline shadow** (`box-shadow: 0 1px 2px rgba(43,36,31,.06)`; dark `0 1px 2px rgba(0,0,0,.3)`): the selected segment half, and nothing else.

The tab bar is the one surface with a glass treatment instead of a shadow: a 92%
card-colour mix with `backdrop-filter: saturate(1.4) blur(12px)` and a 1px
border on the edge that faces the content.

### Named Rules

**The Hairline-First Rule.** Separation is a 1px border before it is ever a
shadow, and each of the two shadows has exactly one owner: the full shadow is
the card's, the hairline shadow is the selected segment half's. A new surface
earns the card shadow only by being a card; anything inside a card separates by
surface tint and hairline alone and gets no shadow at all.

## Shapes

Three tokenised radii carry the whole system and each has one job: 18px for
cards, 12px for anything pressable or any tinted block inside a card, 13px for
the position chips. Two smaller values appear where a 12px corner would look
heavy at that size — 9px on a segment option and on the washed table row's end
cells, 7px on the 22px checkbox and on the global focus ring. Fully round (99px)
is reserved for true pills: the cheat-sheet pills, the tutorial's filter chips
and the verdict badge. Circles are literal circles: the 26px step number, the 8px
progress dots, and the 17-unit player token on court.

Borders do structural work at two weights: 1px for card edges and table rules,
1.5px for a thing that must read as a bounded object at small size — the step
numeral disc, the map tile, the front-row pill, the resting player token.

The court is the only large-radius exception: its surround rectangle is drawn at
16 SVG units, close enough to the card radius to read as part of the same
family; the mini-map's zone squares round at 1.5 units.

Dashes are a structural device, not decoration, and each pattern means one
thing: `9 5` is your rotation zone, `8 5` a legal box, `3 4` a violated box or a
move target, `5 4` a ghost (neighbour) box, `4 7` a movement still to come,
`4 3` a libero's token, `3 5` a ghost path.

### Named Rules

**The Three-Radii Rule.** 18px card, 13px chip, 12px control. Deviate only
downward and only below 24px of element height — 9px and 7px are the whole set
of exceptions — and never introduce a fourth mid-scale value. The focus ring sits
on the scale at 7px rather than off it.

**The Meaningful Dash Rule.** A dashed stroke always encodes state. Never dash a
line for texture, and never reuse an existing pattern for a different meaning.

## Components

### Buttons
- **Shape:** 12px control radius, 42px minimum height.
- **Default:** surface tint with full ink, 700 at 15px, `0 15px` padding, 7px gap to its icon.
- **Primary:** action orange with action ink; hover mixes 12% of `{colors.ink}` into the fill (`color-mix(in srgb, var(--action) 88%, var(--ink))`), so the same rule darkens the button in light and lifts it in dark.
- **Icon-only:** a 42px square with no padding and an `aria-label`.
- **Hover / Active:** hover moves default buttons to the pressed surface tint; active scales to 0.96 over 120ms on `cubic-bezier(.22,1,.36,1)`. Disabled drops to 0.36 opacity and cancels the scale.
- **Link-like:** an inline button styled as action-*text* 700 with a 1.5px underline at 2px offset. The only underlined text in the app.

### Chips
- **Position chip** (the app's primary control): a surface-tinted 13px-radius tile holding the position name at 800/15px and its role line at 600/11px in secondary ink, three across on a phone and six across from 560px. Selected (`aria-pressed="true"`) it fills with action orange and its role line goes to action ink at 85% opacity. Press scales to 0.96.
- **Rotation key:** a flex-1 42px tile at 800/18px tabular, surface tint resting, action orange when pressed. Press scales to 0.94.
- **Tutorial chip:** a true 99px pill at 700/13px with a 58px minimum width. Three states: surface resting, action orange under action ink when selected, and a fault variant that rests as fault crimson on fault wash and inverts to solid fault crimson under fault ink when selected.

### Cards / Containers
- **Corner Style:** 18px.
- **Background:** card white on the warm ground.
- **Shadow Strategy:** the card shadow, the system's only full lift (see Elevation).
- **Border:** 1px hairline.
- **Internal Padding:** 16px, with a 12px column gap between children.
- Section headers inside a card stack their title and context line on a phone and align them on a shared baseline from 480px, the context line at 600/13px secondary ink.

### Inputs / Fields
There are no text inputs. The only form control is a checkbox: a 22px
appearance-none square at 7px radius with a 2px strong-hairline border on card
white, which fills action orange when checked and draws a 2.5px action-ink tick
that scales in from 0 over 200ms. Hover moves the edge to muted ink. Its label is
600/13px secondary ink and promotes to full ink when checked, via
`:has(input:checked)`.

### Navigation
A two-item tab bar, fixed to the bottom on phones inside a glass surface, order
`-1` and sticky to the top from 900px. Each tab is a column of a 23px drawn icon
over a 13px/700 label in secondary ink; the selected tab is the only orange thing
on the bar — action-text label and icon on an action-wash pad at 12px radius.
Press scales to 0.97. From 900px the tab becomes a row with a 9px gap and
`9px 18px` padding, centred, at the same label size.

### Focus
A single global treatment: `3px solid {colors.action-text}` at 2px offset with a
7px radius on `:focus-visible` — the text value, not the fill, so the ring itself
clears contrast against paper. There is no second focus style anywhere.

### Icons
A single inline SVG sprite at the top of the document with eight symbols —
rules, court, play, stop, prev, next, rotate, switch — all on a 24×24 viewBox.
They render through `<use>` at 20px (23px in tabs, 16px as a step chevron) with
`stroke: currentColor`, `fill: none`, 2px stroke weight and round caps and
joins. Solid icons opt in with a `fill` modifier that swaps to
`fill: currentColor`. The play/stop pair swaps by CSS on a `.playing` class
rather than by re-rendering.

### Steps list (signature component)
A column of left-aligned surface-tinted rows at 12px radius laid out as a
three-column grid — a 28px numeral gutter, the text column, and a 16px trailing
column holding a drawn chevron. The chevron is present at rest in muted ink, so
the row reads as pressable on a phone that has no hover. The numeral is a 26px
circle at 800/13px on card white with a 1.5px hairline. The current row
(`aria-current="step"`) washes in action-soft, inverts its numeral to action ink
on orange and turns its chevron action-text; a past row's numeral fills solid ink
and its heading drops to secondary ink.

### Rotation map (signature component)
Six tiles across, each a 12px-radius surface block with a 1.5px hairline border,
an 11px/800 tabular `R`-label, and a 34×26 mini court whose six zone squares fill
card white on a strong-hairline stroke with the player's own zone filled action
orange. Selected (`aria-pressed="true"`) the tile washes action-soft, its border
goes to the action fill and its label to action-text — a bordered control that
changes its border, not just its background, when pressed.

### Court (signature component)
The system's centrepiece and the reason the palette has a court-only token set.
A tan inner court on a warm surround, white 3-unit boundary and 2-unit
three-metre line, a 5-unit ink net line that overshoots both sidelines, and zone
numerals at 800/22 units tabular in court-numeral brown sitting in each zone's
bottom-left corner, drawn under the court lines. The court's own labels —
`NET · OPPONENT`, `3 m line`, `end line` — are 700/11 units in secondary ink.

Player tokens are 17-unit circles with 800/12-unit centred labels and an
optional 11-unit tag above. Variants: resting (card fill, 1.5-unit
strong-hairline stroke), `dim` at 62% opacity for context players, `pass` filled
solid ink with a card-white label for serve-receive passers, `lib` as card white
with a 2-unit `4 3` dashed ink stroke for the libero, `me` filled action orange
with an action-ink label and an action-text tag for the user's own player, and
`bad` filled fault crimson with a fault-ink label and a fault-crimson tag when a
rule has broken. Tokens travel on a 700ms `cubic-bezier(.33,1,.45,1)` transform
and drop the transition entirely while a court is draggable.

Your rotation zone is a dashed box, not a tint: a 2.5-unit action-text stroke on
a `9 5` dash over the action fill at 10% opacity, sliding between zones over
450ms. Movement lines are action-fill strokes — 3.5 units solid for a move
already made, 2.5 units on a `4 7` dash at 50% opacity for one still to come —
with the completed segment drawing itself in over 700ms. Waypoints and the drag
target are action-text rings; ghost paths and ghost arrowheads are muted ink.

### Legal box (signature component)
The overlap rule, drawn. A rectangle computed from the selected player's
neighbours: mint legal field at **82%** fill with a 2.5-unit `8 5` dashed legal
edge; on violation it switches to the pink fault field, also at 82%, with a
`3 4` dash; a `ghost` modifier for a neighbour's box drops to 6% fill and a
1.5-unit `5 4` stroke. Geometry animates over 200ms.

The near-opaque fill is only safe because of the drawing order: the box goes
into the court's *back* layer, beneath the court lines and the zone numerals in
both builders, so the lines and figures still read straight through it while the
field itself lifts cleanly off the tan instead of merely tinting it. A highlight
drawn into the front layer may not use these opacities.

In the tutorial the box is the lesson and shows at full strength; in the tracker
it sits behind the players and reads quieter — 62% fill, and the ghost variant
goes to stroke only.

The tracker also draws fewer of them. It renders the selected player's own box
plus only the zones in `NEIGHBOURS[z]` that actually constrain them — three for
a middle-row player, two for a corner — and nothing else. The tutorial's
"Every box at once" toggle is the one place all six appear, because there the
comparison *is* the lesson.

### Table / pills
A hairline-ruled table at 13px tabular with 700/11px secondary-ink headers; the
last row drops its rule. The current row washes in action-soft with 9px corners
on its first and last cells. Pills inside it are 99px, 700/11px, `2px 8px`, in
exactly three variants: surface-2 on secondary ink by default; the front-row
marker keeps the same surface-2 ground but goes full ink with a 1.5px
strong-hairline outline, so it reads as a bounded label rather than a filled
badge; and the serving marker, the one filled pill, action orange on action ink.

### Progress dots
8px circles in surface-2 that darken to strong hairline on hover; the current dot
fills action orange and scales 1.3×.

### Motion
One short duration for state and one long one for the court. State colour and
background changes run 180ms `ease`. Presses run 120ms
`cubic-bezier(.22,1,.36,1)` with a 0.94–0.97 scale depending on target size; the
checkbox tick scales in over 200ms on the same curve. Court travel and
line-drawing run 700ms `cubic-bezier(.33,1,.45,1)`; the rotation-zone box moves
at 450ms `ease`; geometry on the legal box moves at 200ms.
`prefers-reduced-motion: reduce` collapses every animation and transition to
0.01ms and resolves the line-draw to its finished state.

### Named Rules

**The Resting Affordance Rule.** A pressable row or tile shows that it is
pressable without being hovered, because the primary device is a phone and there
is no hover there. The step row carries a drawn chevron at rest; the map tile
carries a 1.5px border that changes colour when pressed. Hover styling is an
addition for pointer devices, never the only signal that a thing can be touched.

**The Drawn-Icon Rule.** Every icon comes from the document sprite as SVG on a
24×24 viewBox at 2px stroke. No icon font, no emoji, and no typographic glyph
standing in for an icon. Punctuation used as punctuation — the middle dot in
`Middle 1 · zone 3` and in the court's `NET · OPPONENT` label — is text, not an
icon, and is fine.

**The Only-The-Marks-That-Carry-The-Rule Rule.** A diagram draws the marks that
constrain the answer and no more. The tracker's overlap view shows the selected
player's box and only the neighbours that bound it — two or three, never six —
because a mark that explains nothing still costs the reader a glance. Showing
every mark at once is a deliberate, labelled mode (the tutorial's "Every box at
once"), not a default.

**The 180/700 Rule.** State changes take 180ms; anything travelling across the
court takes 700ms on `cubic-bezier(.33,1,.45,1)`. The three exceptions are
already spent — 120ms press, 200ms tick and box geometry, 450ms zone box. A new
transition picks an existing duration, not a seventh.

## Do's and Don'ts

### Do:
- **Do** spend the accent by job: `{colors.action}` as a fill, `{colors.action-ink}` as the only thing that sits on that fill, `{colors.action-text}` for every orange word, stroke and the focus ring on paper.
- **Do** keep orange of any value on something pressable, selected or live, and use the action wash (`{colors.action-soft}`) when a thing is current but not pressed.
- **Do** measure a new filled control's label against its fill at text size, and ship a measured ink token rather than assuming white works.
- **Do** keep the action voice warm and the fault voice cool, and check any new tint against both the current-state wash and the fault wash.
- **Do** keep every colour in the stylesheet a token — reach for a `color-mix()` of two tokens, as the primary button's hover does, rather than a literal.
- **Do** separate surfaces with the 1px hairline border first; give a card the border *and* the card shadow, and give everything inside a card no shadow at all.
- **Do** build a control on the 12px control radius at a 42px minimum height, surface tint resting and surface-2 on hover.
- **Do** pick every CSS font-size from `--t-1` … `--t-6` (11 / 13 / 15 / 18 / 21 / 25px) and set body text at weight 500, not 400.
- **Do** size text drawn inside the court in drawing units from its own three-value scale (22 / 12 / 11).
- **Do** set every figure — zone, rotation, step, table, court numeral — with tabular numerals.
- **Do** draw a court highlight into the back layer, under the lines and numerals, if it is to carry a near-opaque fill.
- **Do** draw only the marks that carry the rule, and make "show everything" an explicit, labelled mode.
- **Do** give a pressable row its affordance at rest: a drawn chevron, or a border that changes on press.
- **Do** add new icons to the document sprite on a 24×24 viewBox at 2px stroke with round caps and joins.
- **Do** define any new colour in both the light `:root` and the `prefers-color-scheme: dark` block in the same commit.
- **Do** honour `prefers-reduced-motion` for anything new that moves, and keep `env(safe-area-inset-*)` in the page's padding.
- **Do** give any new dashed stroke a meaning, and reuse an existing pattern only for that same meaning.

### Don't:
- **Don't** set a word, a stroke or a focus ring in `{colors.action}`; that value is a fill and does not clear 4.5:1 on warm paper.
- **Don't** put white on `{colors.action}` — it measures 2.84:1. The fill's label is `{colors.action-ink}`, and a fault fill's label is `{colors.bad-ink}`.
- **Don't** write a colour literal in CSS. No hex, no `rgba()`, no `#000` inside a `color-mix()`; mix toward `{colors.ink}` instead.
- **Don't** introduce a second accent hue. If a distinction needs more colour, use the surface tints, the ink ramp or the hairline.
- **Don't** let the fault voice drift back toward the accent's hue; crimson and amber are held ~36° apart on purpose.
- **Don't** put mint (`{colors.ok-field}`) or pink (`{colors.bad-field}`) anywhere but the court SVG; chrome's semantic voice is the verdict badge's wash at badge size.
- **Don't** put a near-opaque highlight in the court's front layer, over the lines and numerals; the 82% / 62% fills are licensed by the back layer alone.
- **Don't** draw every available mark on a diagram by default — draw the ones that constrain the answer.
- **Don't** nest a bordered white card inside another card — use a surface-tinted 12px block.
- **Don't** put a shadow on anything that is not a card or the selected segment half, and don't add a hard offset shadow; both values in this system are soft.
- **Don't** write a literal px font-size in CSS, and don't invent a step between two ramp tokens.
- **Don't** add a fourth mid-scale radius. 18 card / 13 chip / 12 control, with 9px and 7px only below 24px of height, and 99px only for true pills.
- **Don't** introduce a second font family, including a monospace face for numbers.
- **Don't** uppercase anything except the verdict badge; the court's caps label is copy, not a text-transform.
- **Don't** use a glyph character or icon font where an icon is meant; add a sprite symbol instead.
- **Don't** rely on hover alone to show that something is pressable.
- **Don't** build a seventh motion duration — 180ms state, 700ms court travel, with 120 / 200 / 450ms already allocated.
- **Don't** anchor navigation to the bottom above 900px, or render both a bottom and a top bar at once.
