---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","learn.js","tracker.js","core.js"]
---

Scope: the whole two-tab app (index.html and its stylesheet and three scripts). Visitor mode: Operate.

Audience: club players new to the 5-1 and the coaches teaching them, on a phone in a bright gym between drills and at home working through the tutorial. Task: answer "where do I stand right now", and understand the rule that decides it. Content and copy are fixed by the incumbent build and must not change. Constraints: static GitHub Pages, no build step, offline service worker, light and dark, keyboard operable, reduced-motion honoured.

## Direction contract

THESIS: Colour means you can touch it. One saturated orange appears only on things that are pressable, selected or live; everything else is warm paper and white cards. It refuses the sports-app default — dark screen, neon accents, scoreboard voice — and the idea that a volleyball tool must look energetic to feel useful.

OWN-WORLD: Warm tinted ground #FFF4E6, white cards at 18px radius with a hairline #E7DACB border and one soft offset shadow, a #F7EBDD surface tint for unpressed controls, ink #2B241F with warm secondary #6F625A, and exactly one accent, action orange #FF6A3D. Self-hosted Nunito, rounded humanist, 15px body on a tight 1.18 scale, tabular numerals on every zone and rotation figure. Icons are drawn SVG at one stroke weight; no glyph characters anywhere. Court state has its own pair, a mint legal field and a coral fault field, because they sit on tan and must lift off it.

STORY: The visitor taps their position and rotation and immediately sees their spot, their three moments and why that spot is legal. A beginner starts in Rules explained and walks nine steps that build to an overlap rule they can drag with a finger. Both leave able to take the court without asking.

FIRST VIEWPORT: Warm ground, a compact title line carrying the app name and the live "Middle 1 · zone 3" readout. Then white cards in one scrolling column: the position roster of six tinted chips with their role lines — this is the primary action, the first thing the visitor touches and the control the whole app answers to — then rotations 1–6 and the receive/serve segment, then the court card with the court full-width, the selected player's token orange and the overlap box dashed. A persistent bottom bar holds Rules explained and Rotation tracker in thumb reach, the active tab the only orange thing on it; above 900px that bar moves to the top, where bottom-anchored navigation would be wrong. Playback sits under the court as a secondary control and is reached by scrolling.

FORM: Warm Consumer App (catalog world digital-design-canon-warm-consumer-app-surface), dealt as a challenger and chosen by the user over assigned grounded candidate 5, Tackle Twill (team kit graphics), ranked 5 of 7 on my own list. seed:98ca54a9ae783abf

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Fonts: PRODUCT.md records the font question as unanswered. Resolved here as self-hosted Nunito woff2 in `assets/fonts/`, which keeps the offline service worker whole and adds no third-party request. Reversible to a rounded system stack if the user objects to committing binaries.
