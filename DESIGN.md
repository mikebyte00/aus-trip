---
name: Australia Trip Map
description: A 15-day itinerary as a run of holiday posters over a full-bleed map.
colors:
  harbour-ultramarine: "#163a6b"
  ultramarine-wash: "#dce6ea"
  sand-paper: "#efe1c2"
  sand-paper-deep: "#e3d0a8"
  navy-ink: "#14233d"
  slate-ink: "#4a5468"
  ochre-wash: "#fbe3a6"
  ochre-ink: "#8a4b06"
  current-coral: "#e0603e"
  gap-rust: "#b23c17"
  on-band-cream: "#fff7e6"
  on-band-mist: "#d3dcea"
  sea-mist: "#cfe0e2"
  eucalypt: "#3d7a52"
  tick-stone: "#9a8f76"
  rule-sand: "#d3bf95"
  leg-singapore: "#2c8c7a"
  leg-home: "#7d8794"
  night-ultramarine: "#2b5a9a"
  night-ultramarine-wash: "#1a2b44"
  night-paper: "#14213a"
  night-paper-deep: "#1e2d48"
  night-ink: "#f1e9d6"
  night-ink-soft: "#b7bfcc"
  night-ochre-wash: "#4d3a12"
  night-ochre-ink: "#f6c35a"
  night-ochre-solid: "#e0a53a"
  night-coral: "#ff7a52"
  night-gap: "#ff9a70"
  night-on-band-mist: "#c3cfe2"
  night-sea: "#0c1626"
  night-eucalypt: "#74c290"
  night-tick: "#6c7486"
  night-route: "#8fb0e0"
  night-label: "#a9c3ea"
  night-rule: "#2e3e5a"
  night-leg-singapore: "#4fb3a0"
  night-leg-home: "#8a939e"
typography:
  display:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "clamp(25px, 7vw, 32px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  time-large:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  time:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    fontFeature: "tnum"
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  chip:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
  button:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  band-label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    letterSpacing: "0.1em"
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.12em"
rounded:
  focus: "6px"
  chip: "8px"
  button: "10px"
  sheet: "16px"
  disc: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "14px"
  lg: "16px"
  sheet-x: "18px"
  sheet-x-wide: "24px"
  tap: "44px"
components:
  day-chip:
    backgroundColor: "{colors.harbour-ultramarine}"
    textColor: "{colors.on-band-cream}"
    typography: "{typography.chip}"
    rounded: "{rounded.chip}"
    padding: "7px 14px"
  day-button:
    backgroundColor: "{colors.sand-paper-deep}"
    textColor: "{colors.navy-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 12px"
    height: "44px"
  day-button-hover:
    backgroundColor: "{colors.ochre-wash}"
  next-row:
    backgroundColor: "{colors.ochre-wash}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.chip}"
    padding: "10px 14px"
  next-row-night:
    backgroundColor: "{colors.night-ochre-solid}"
    textColor: "{colors.night-paper}"
    rounded: "{rounded.chip}"
    padding: "10px 14px"
  note-flag:
    backgroundColor: "{colors.ultramarine-wash}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.chip}"
    padding: "8px 12px"
  pin:
    backgroundColor: "{colors.harbour-ultramarine}"
    rounded: "{rounded.disc}"
    size: "16px"
  pin-current:
    backgroundColor: "{colors.current-coral}"
    rounded: "{rounded.disc}"
    size: "30px"
---

# Design System: Australia Trip Map

## Overview

**Creative North Star: "Holiday Poster Litho"**

The trip reads as a run of 1930s Australian holiday posters laid over a quiet map. Every colour is a flat lithographic ink: harbour ultramarine carries the shell (chips, pins, route, the date band), warm sand paper is the sheet ground, sun ochre marks what has a time, coral marks where you are today, and eucalypt green marks the road already travelled. The sheet's head is a poster horizon for the current region: flat bands of sky, a plain sun or moon disc, and a deep band that the date sits on.

The layout is a full-bleed map with one sheet: a bottom sheet on phones and a 440px side panel from 900px up. The density is glance-first. A large day title, one Sleep line and one ochre "next" row with a big time fill the first view, and the rest of the detail unfurls below. Hierarchy comes from scale and weight within a single geometric sans; there is no second typeface.

Night is a separate print of the same poster, not an inverted one. The paper turns to deep navy, each horizon band steps darker in value, the sun becomes a moon, and the next-up row turns solid ochre with dark ink.

**Key Characteristics:**
- Flat inks with hard stops only; colours never blend inside a band.
- Ultramarine shell, sand paper ground, coral for now, eucalypt for done.
- Ochre fills belong to timed rows.
- One per-region poster horizon in the head of the sheet.
- Jost at 400, 500 and 700 for everything.
- Light and dark are two full token sets.

## Colors

A small set of poster inks on sand: one cool shell colour, one warm signal colour, and a coral that appears once per screen.

### Primary
- **Harbour Ultramarine** (harbour-ultramarine): the shell. Day chip, theme and offline buttons, receded pins, the route line, section labels and map links (as `--label`), the Sydney leg ticks, and the deep band of most horizons. At night it lifts to Night Ultramarine for chips, while route and labels move to the lighter Night Route and Night Label so they read on the dark sea.

### Secondary
- **Ochre Wash / Ochre Ink** (ochre-wash, ochre-ink): timed things. The wash fills the "next" row; the ink colours every time (the next row's large time, timeline times, flight departure and arrival times). The ink is also the focus-ring colour, and the wash is the button hover and active state and the text-selection colour. At night the next row becomes solid Night Ochre Solid with Night Paper text.
- **Current Coral** (current-coral): the current stay's pin and its bloom, and the WA leg ink. Nothing else.

### Tertiary
- **Eucalypt** (eucalypt): legs already travelled on the route, and the "saved for offline" dot.
- **Gap Rust** (gap-rust): "To confirm" text only. Unknowns stay visible in this colour and are never hidden.

### Neutral
- **Sand Paper** (sand-paper): the sheet ground; also the 3px ring around pins and the saved-offline chip.
- **Deep Sand** (sand-paper-deep): resting fill for the prev/next buttons.
- **Navy Ink / Slate Ink** (navy-ink, slate-ink): body text and secondary text (brief, field labels, meal names).
- **Sea Mist** (sea-mist): the map's water and body background.
- **Rule Sand** (rule-sand): dashed section rules, the nav's top rule and the scrollbar.
- **On-band Cream / Mist** (on-band-cream, on-band-mist): text on ultramarine chips and on the horizon's deep band (date, then region).
- **Ultramarine Wash** (ultramarine-wash): the note flag fill.
- **Tick Stone** (tick-stone): the fallback colour for day ticks.

### Leg inks
Day ticks are grouped by leg and dyed in that leg's ink: Singapore in leg-singapore teal, Western Australia in current-coral, New South Wales in harbour-ultramarine, and home in leg-home slate. At night they use night-leg-singapore, night-coral, night-route and night-leg-home. Ticks sit at 45% opacity, and the current day's tick is taller, wider and at full ink. A 6px gap separates the legs.

### Region horizons
Each region's head is set with six custom properties: `--h1` sky, `--h2` middle band, `--h3` deep band (the date band), `--hs` disc, `--sun-y` disc centre (defaulting to the sea line, where the disc is half set), and `--shape` (an optional flat silhouette on the sea line). The disc is 17px in radius and sits at 74% across. The values live in the sidecar (`extensions.horizons`) and in `css/app.css`.

| Region | Used for | --h1 / --h2 / --h3 | Disc, position, shape |
|---|---|---|---|
| tropic | Singapore | #f4a582 / #2c8c7a / #124a45 | #ffe8b0, 30px |
| sunset | Perth, Fremantle | #f2b134 / #e0603e / #163a6b | #fff1cf, half set on the sea line |
| island | Rottnest | as sunset | #fff1cf, 36px, low island silhouette in #163a6b |
| harbour | Sydney, Bondi, Homeward, fallback | #a9d3df / #3f88b0 / #163a6b | #f2b134 ochre sun, 22px |
| ridges | Blue Mountains | #c9d6e3 / #c9d6e3 / #2a4466 | #fff4dc, 38px, two haze ridges #8ea4bf / #5b7598 |
| grey | London | #c3c8cf / #8a939e / #39424e | #eef0f2, 34px |

At night every disc becomes a #ece4cc moon, and the bands step darker in value: tropic #8a4a62 / #1d5f56 / #0f2f2c; sunset and island #b0662a / #7a2f22 / #0f2340; harbour #3d6c96 / #1d4466 / #0c1f3a; ridges #4a6080 / #4a6080 / #142339 with ridges #324660 / #22334c; grey #5a616b / #353b44 / #1c2128.

### Named Rules
**The Ochre Reservation Rule.** Ochre fills only timed rows (the "next" row), and ochre ink only colours times. Beyond that, ochre appears only as interaction feedback (hover and active wash, focus ring, selection). Never use it as decoration or as a resting fill for a control.

**The One Coral Rule.** Coral marks the current stay: one pin, one bloom. It never fills a surface. Its only other use is the WA leg ink on day ticks and horizon bands.

**The Route Rule.** Legs still to come are drawn in ultramarine (`--route`) at 50% opacity: ground legs dashed at 2.5px, flights and day trips dotted at 3px. Travelled legs turn eucalypt (`--route-done`) at full opacity and 4px, solid for ground legs and still dotted for flights and day trips. The map reads both colours from CSS, so each theme carries its own pair.

**The Night Print Rule.** Dark mode is a separate print with its own tokens for every role. Each horizon band is a clear value step darker than the one above it, and the disc becomes a moon.

## Typography

**Display Font:** Jost (with system-ui, sans-serif), self-hosted at 400, 500 and 700.
**Body Font:** Jost.

**Character:** A geometric poster sans used at three weights. Scale, weight, tracking and tabular figures carry the hierarchy, with no second family.

### Hierarchy
- **Display** (700, clamp(25px, 7vw, 32px), 1.1, -0.015em, balanced wrap): the day title.
- **Time, large** (700, 26px, 1, tabular): the time in the "next" row.
- **Time** (700, 18px, tabular, ochre ink): flight times; timeline times use the same weight at 15px.
- **Body** (400, 16px, 1.55): the base. Brief, timeline and meals use 400 at 15px/1.5, and the brief is capped at 60ch.
- **Chip** (700, 14px): day chip and offline chip, with tabular figures.
- **Button** (500, 14px, tabular): prev/next.
- **Band label** (500, 14px, 0.1em, uppercase, tabular): the date and region on the horizon's deep band.
- **Label** (500, 12px, 0.1–0.12em, uppercase): field labels (Sleep, Flight) and section headings (The day, Meals, Notes) in ultramarine label ink.

### Named Rules
**The Tabular Time Rule.** Every time, date and day count is set in tabular figures.

## Layout

The map fills the viewport. On phones the sheet is anchored to the bottom (up to 86vh), with a 66px horizon head that also works as the drag handle. Detail unfurls downward, through a grid-row and clip-path transition. From 900px the sheet becomes a full-height side panel `min(440px, 40vw)` wide. There the map stops at the panel's edge, detail is always open, the grab handle and toggle are hidden, and the head grows to a 76px sky above the date band. Floating chips sit 12px from the top, plus the safe-area inset. Sheet content is inset 18px on phones and 24px on the panel. Vertical rhythm runs in 8, 12, 14 and 16px steps. Every control is at least 44px tall; pins get an invisible 44px tap ring.

## Elevation & Depth

The inks are flat, but the sheet and chips float over the map with soft, ambient, black-based shadows. Shadows are never hard offsets. In both themes the shadow colour is black (`--shadow: 0 0 0`).

### Shadow Vocabulary
- **Chip float** (`box-shadow: 0 4px 14px rgb(0 0 0 / .22)`): day, theme and offline chips.
- **Pin rest** (`box-shadow: 0 1px 3px rgb(0 0 0 / .3)`): receded pins.
- **Pin lifted** (`box-shadow: 0 6px 14px rgb(0 0 0 / .35)`): the current pin.
- **Sheet** (`box-shadow: 0 -10px 30px rgb(0 0 0 / .2)`): the bottom sheet; the side panel uses `-8px 0 30px rgb(0 0 0 / .12)`.

### Named Rules
**The Lift-the-Present Rule.** Only the current pin lifts. It grows from 16px to 30px, turns coral and goes to full opacity, and it blooms once (1.6s, a ring scaling to 2.6x and fading out). Other pins stay ultramarine at 70% opacity. The bloom only runs when the user has not asked for reduced motion.

## Shapes

Soft rectangles and full discs. Chips and inset rows are 8px, buttons 10px, the bottom sheet's top corners 16px, and the side panel is square. Pins, the sun and moon disc, and the offline dot are full circles. Section rules are 1px dashed sand; the nav rule is 1px solid. The horizon is built from hard-stop bands, with optional flat SVG silhouettes 20px tall on the sea line.

## Components

### Day chip and floating chips
- **Style:** solid ultramarine, cream 14px/700 text, 8px corners, 7px 14px padding, chip-float shadow.
- **Offline:** the same chip with an 8px ochre dot before the label. Once saved, it turns sand with slate 400 text and a eucalypt dot.
- **Theme toggle:** a 44px square chip holding a filled sun or moon icon.

### Prev/next buttons
- **Shape:** 10px corners, 44px minimum height, 0 12px padding, 4px gap to an 18px stroke chevron.
- **Rest:** deep sand fill. **Hover / Active:** ochre wash, with a 0.2s background transition. **Disabled:** 35% opacity.
- **Focus (global):** 2px ochre-ink outline, 2px offset, 6px corners.

### The "next" row (signature)
An ochre-wash band (8px corners, 10px 14px padding) with a 26px ochre-ink time and the item text beside it. At night it is solid Night Ochre Solid with Night Paper text for both time and item.

### Poster horizon head (signature)
Layer order from the top: deep band from the sea line down, optional silhouette, the 17px disc, then the two sky bands split at the horizon line. On phones the sea line is at 66px and the sky split at 40px; on the panel they are at 76px and 48px plus the safe-area inset. The date and region sit on the deep band. The grab bar and toggle are inked in `--h3`.

### Day ticks
3×12px rounded strokes in the leg ink at 45% opacity, inside 12×44px tap columns. The current day's tick is 4×22px at full ink, with a 6px gap between legs.

### Note flag
An ultramarine-wash block, 8px corners, 8px 12px padding, 14px text.

### Links
Map and timetable links use ultramarine label ink at 500 weight, underlined with a 3px offset and followed by a stroke "out" arrow. They have a 44px minimum height.

### Icons
A single inline SVG set on a 24px grid, drawn as 1.75 round strokes in currentColor and shown at 18px.

## Do's and Don'ts

### Do:
- **Do** keep every horizon band a flat ink with hard stops, defined through `--h1`/`--h2`/`--h3`/`--hs`/`--sun-y`/`--shape`, with a night set that steps down in value.
- **Do** keep ochre fills for timed rows, ochre ink for times, and solid ochre with dark ink for the next row at night.
- **Do** draw future legs in ultramarine at 50% opacity and travelled legs in eucalypt; dot flights and day trips, dash ground legs.
- **Do** lift only the current pin: coral, 30px, a single bloom. Receded pins stay ultramarine at 70% opacity.
- **Do** dye day ticks in their leg's ink.
- **Do** set times, dates and counts in tabular Jost 700.
- **Do** give every control a tap target of at least 44px, and gate all motion behind `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** blend colours inside a band, and don't draw rays around the sun; the disc stays plain.
- **Don't** use ochre as a resting fill for buttons or chips, or as decoration.
- **Don't** use coral anywhere except the current pin and the WA leg ink.
- **Don't** add a second typeface or weights outside 400, 500 and 700.
- **Don't** use hard offset shadows; elevation stays soft and ambient.
- **Don't** reuse light tokens at night; every role has its own night value.
