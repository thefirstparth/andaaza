---
name: Andaaza
description: "Watch the world change its mind. A calm reading of the world's prediction markets, for watching trends. Never a place to bet."
version: alpha
colors:
  bg: "#E4E8EF"
  card: "#F8FAFC"
  sunk: "rgba(17,23,34,0.05)"
  ink: "#111722"
  ink2: "#3A4352"
  muted: "#5D6778"
  line: "rgba(17,23,34,0.08)"
  flat-bg: "rgba(17,23,34,0.06)"
  white: "#FFFFFF"
  black: "#000000"
  neel: "#3243D0"
  mari: "#E1970E"
  mari-ink: "#9A6200"
  up: "#0D7553"
  down: "#B53636"
  upbg: "rgba(13,117,83,0.11)"
  downbg: "rgba(181,54,54,0.11)"
  c1: "#2F5BEA"
  c2: "#E2671A"
  c3: "#13917F"
  c4: "#A52A8C"
  c-rest: "#C5CBD5"
  spark: "#1B2230"
  slope-other: "#A3ABB8"
  map-up: "#12A27A"
  map-down: "#DA4F45"
  map-flat: "#E6EAF0"
  glass: "rgba(255,255,255,0.56)"
  glass-edge: "rgba(255,255,255,0.75)"
  glass-hi: "rgba(255,255,255,0.95)"
  glass-lo: "rgba(17,23,34,0.07)"
  glass-solid: "#F6F8FB"
  glass-on: "rgba(255,255,255,0.85)"
  bloom-neel: "rgba(80,100,255,0.16)"
  bloom-mari: "rgba(230,160,30,0.12)"
  shadow: "rgba(17,23,34,0.25)"
  shadow-soft: "rgba(17,23,34,0.05)"
  shadow-pill: "rgba(17,23,34,0.12)"
  drop-1: "#8592FF"
  drop-2: "#3747D6"
  drop-3: "#1D2797"
  drop-water-1: "#2B39C4"
  drop-water-2: "#121A78"
typography:
  label:
    fontFamily: Geist Mono
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.12em
  detail:
    fontFamily: Geist
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: Geist
    fontSize: 13.5px
    fontWeight: 500
    lineHeight: 1.35
  title:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.25
  card-heading:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 650
    lineHeight: 1
  figure:
    fontFamily: Geist
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
    fontFeature: tnum
  brand:
    fontFamily: Geist
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
  market-title:
    fontFamily: Geist
    fontSize: 27px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.02em
  page-title:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  page-title-phone:
    fontFamily: Geist
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  figure-big:
    fontFamily: Geist
    fontSize: 54px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.03em
    fontFeature: tnum
  seal:
    fontFamily: Tiro Devanagari Hindi
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1
rounded:
  tile-44: 13px
  tile-32: 9px
  row-list: 22px
  card: 22px
  chart-card: 22px
  ov-card: 20px
  bar: 22px
  search: 13px
  pill: 999px
  change-pill: 7px
  tag: 5px
  map-tile: 10px
  phone-list: 24px
spacing:
  bar-top: 14px
  bar-height: 60px
  cats-height: 46px
  bar-gap: 12px
  col-gap: 22px
  rail: 360px
  rail-market: 380px
  row-y: 11px
  row-x: 16px
  row-gap: 14px
  card-x: 16px
  card-y: 14px
  phone-inset: 12px
  phone-head-x: 18px
  tab-bottom: 26px
motion:
  state-change:
    duration: 600ms
    timingFunction: spring
  tilt-return:
    duration: 700ms
    timingFunction: spring
  open-market:
    duration: 550ms
    timingFunction: cubic-bezier(0.2, 0.9, 0.25, 1.12)
  count-up:
    duration: 900ms
    timingFunction: cubic-bezier(0.33, 1, 0.68, 1)
  map-recolour:
    duration: 350ms
    timingFunction: ease
  replay-step:
    duration: 200ms
    timingFunction: linear
components:
  glass-bar:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.bar}"
    height: "{spacing.bar-height}"
  list:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.row-list}"
  change-pill-up:
    backgroundColor: "{colors.upbg}"
    textColor: "{colors.up}"
    rounded: "{rounded.change-pill}"
  change-pill-down:
    backgroundColor: "{colors.downbg}"
    textColor: "{colors.down}"
    rounded: "{rounded.change-pill}"
  change-pill-flat:
    backgroundColor: "{colors.flat-bg}"
    textColor: "{colors.muted}"
    rounded: "{rounded.change-pill}"
  category-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: 14px
  tag-new:
    backgroundColor: "{colors.mari}"
    textColor: "{colors.white}"
    rounded: "{rounded.tag}"
  tag-live:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.tag}"
---

# Andaaza DESIGN.md

This file is the design contract for Andaaza's 2027 look ("direction A, Sheesha", approved by Parth on 29 Nov 2026).
It is written for whoever builds or changes the page, person or Claude, and for `npm run check:design`, which reads the
tokens above. Nothing reads this file at run time.

**Order of authority:** the non-negotiables in `CLAUDE.md` (runs forever without AI or care, free tier, fast, no
hardcoded markets) come first, then this file, then the reference mockup. Where the mockup and this file disagree,
this file wins.

**Reference mockup:** `design/andaaza-2027-final.html` (open it in a browser; it is not served by the site) and the
same page at https://claude.ai/artifact/SL68WtPgpeettXu5pHkvPT. It draws four screens on desktop (1280 px) and phone
(390 px) from the real reading of 29 Nov 2026, 05:00 IST. Copy measurements from this file, not by eye from the
mockup.

**The research and the two rejected directions** (B "Naksha", a map-first homepage; C "Hisaab", a since-you-looked
homepage) are at https://claude.ai/artifact/TVWwHft2NGQ9hLMNUfv2Nh. What survived from them: B's map as one category
(Screen 4) and C's tally inside Moving (Screen 2).

---

## Overview

Andaaza is a watchlist for trends in the world's prediction markets. Parth opens it to see how minds are changing,
not to bet. The design has one job: make movement easy to read at a glance, on a phone first, and stay calm.

The look in one sentence: **frosted glass on the controls that float (top bar, category bar, phone tab bar, range
switch), solid quiet surfaces under every number, logo tiles with a little real depth, and spring motion that
happens only when something changed.**

Why this direction (from the research, Nov 2026):
- iOS 26 brought Liquid Glass; after a year of readability complaints iOS 27 added a clear-to-tinted slider,
  darker edges and stronger blur. Lesson: glass only on floating controls, never behind numbers.
- Material 3 Expressive replaced fixed-length animation with springs and lets a selected state change shape.
  Lesson: physical motion, an unmistakable selected state, written in plain CSS (`linear()` easing).
- Icons regained depth (layered glass icons in iOS 27, tactile 3D logos in 2026 trend reports). Lesson: soft,
  restrained depth drawn in CSS from the logos Andaaza already has. No 3D files, no WebGL.
- Finance apps are turning into AI chat (Robinhood Cortex, Kraken, Coinbase). Andaaza has no AI; that is the
  difference to design around: the same page and the same rules every day.

Seven rules every screen keeps:
1. **No buy, bet, Yes or No buttons.** The exchange is a grey source line ("Polymarket ↗"), never a call to action.
2. **No urgency.** No countdown clocks, "closing soon", flames, streaks, confetti or badges with counts. A close
   date is a fact, written once.
3. **Money is context, not bait.** "₹44L today" stays small and grey.
4. **Green and red mean the direction of a change, and nothing else.** Never Yes/No, never good/bad, never LIVE.
5. **Every number says whose and when.** A chance names its leader; a change names its window.
6. **Motion only when something changed:** a new reading, a page opening, a drag. Nothing loops except the
   reading dot while updating and a live match's dot. Reduced motion turns all of it off.
7. **Everything new falls back.** No glass support: a solid bar. No view transitions: pages switch at once. No
   new libraries, no WebGL, no new fonts.

What does not change (keep exactly as today, see `CLAUDE.md`): the 15-minute reading rhythm, "updating now", the
last-good-reading note, this device's last copy within 1.5 s, selection rules, merging, Added/New, New leader rules,
rupees with the ₹/$ switch, live scores, cricket from ESPN, In the news, Big bets, the footer's words and Credits,
`/hidden`, the hash addresses, one column per list, zoom 1.25 from 2300 px, the 1000 px phone/desktop split.

---

## Colors

One theme only, between light and dark (Parth: "not a lot of dark, not a lot of white"). There is no dark mode and
no theme switch. Every colour is a token on `:root` with the exact name and value in the front matter above
(`--bg`, `--card`, `--ink`…). Nothing else in `public/index.html` may write a colour literal; see "Design check".

| Token | Value | Use |
|---|---|---|
| `--bg` | #E4E8EF | Page ground ("mist"). Behind it, two faint blooms (below). Also `<meta name="theme-color">`. |
| `--card` | #F8FAFC | Every surface that holds numbers: list, cards, chart card, map card, tables. Never glass. |
| `--sunk` | rgba(17,23,34,.05) | Search field fill, ₹/$ track. |
| `--ink` | #111722 | Text, selected category pill, LIVE tag, play button. |
| `--ink2` | #3A4352 | Unselected category and chip text, tab-bar labels, map tile second line. |
| `--muted` | #5D6778 | Details, labels, axes, source lines. |
| `--line` | rgba(17,23,34,.08) | Row dividers, card outlines (as a 1 px box-shadow ring). |
| `--flat-bg` | rgba(17,23,34,.06) | A "0" change pill, the ₹/$ track's ground. |
| `--neel` | #3243D0 | Brand. The drop, links ("All", "See all"), focus ring, selected tab-bar item. |
| `--mari` | #E1970E | The अंदाज़ा seal, the "New" tag, the new-leader ring on the map, the leader-change mark on charts, the range input accent, the "updating" dot. |
| `--mari-ink` | #9A6200 | Marigold as text on light ground ("New leader ·" on the map and in Biggest shifts). |
| `--up` / `--upbg` | #0D7553 / 11% | A rise: text, pill, move line, dumbbell. |
| `--down` / `--downbg` | #B53636 / 11% | A fall: text, pill, move line, dumbbell. |
| `--c1` … `--c4` | #2F5BEA, #E2671A, #13917F, #A52A8C | Contender colours on a market page, in this order (leader first). The same colour in the chart, the big number and the table's dot. |
| `--c-rest` | #C5CBD5 | Table dot for contenders not drawn. |
| `--spark` | #1B2230 | Every little line on rows (week lines, slopes). Ink, never green/red. |
| `--slope-other` | #A3ABB8 | The runner-up's line in a new-leader slope. |
| `--map-up` / `--map-down` / `--map-flat` | #12A27A / #DA4F45 / #E6EAF0 | Map tile tints only (see Map). |
| `--glass`, `--glass-edge`, `--glass-hi`, `--glass-lo`, `--glass-solid`, `--glass-on` | see front matter | The glass material (see Elevation). |
| `--bloom-neel`, `--bloom-mari` | 16%, 12% | The two blooms behind the page. |
| `--shadow`, `--shadow-soft`, `--shadow-pill` | see front matter | Shadows. |
| `--white`, `--black` | #FFF, #000 | Use these instead of literals (also inside `color-mix`). |
| `--drop-*` | see front matter | The 3D drop logo's gradients. |

Page ground, exactly:
```css
body{background:
  radial-gradient(60% 40% at 8% 0%, var(--bloom-neel), transparent 70%),
  radial-gradient(50% 40% at 100% 100%, var(--bloom-mari), transparent 70%),
  var(--bg) fixed;}
```

Brand and subject colours that are data, not design, stay where they are and are exempt from the token rule:
`BRAND` (brand drawings' tile colours, keyed by logo id), `SUBJ_C` (subject tints) and `STUDIO_C` in
`public/index.html`. Each table gets the marker comment `// design-check: colour table` on the line above it.

Contrast (WCAG, computed from these values): ink on card 17.2:1; ink2 on card 9.5:1; muted on card 5.5:1; muted on bg
4.6:1; up text on its pill 4.7:1 (5.4:1 on card); down text on its pill 4.8:1 (5.7:1 on card); mari-ink on card
4.9:1. White on mari (seal, New) is 2.4:1, so those carry 11–13.5 px bold text only and are never the only way
something is said. (The mockup's first up/down, #0F7F5A/#C13B3B, measured 4.1/4.3:1 on their pills and were darkened.)

---

## Typography

Families (unchanged from today, loaded the same way, with the same system fallbacks):
- **Geist** for everything you read, and for big figures (`font-variant-numeric: tabular-nums` on every figure).
- **Geist Mono** for labels, change pills, the move line beside the big number, chart ticks, times in lists.
- **Tiro Devanagari Hindi**, subset to the seal's letters, for अंदाज़ा and the area seals only.

**The type scale is closed.** Four reading sizes and seven display sizes. Nothing else, anywhere (CSS, inline
styles written by JS, SVG `font-size` attributes). The one exception is map tile figures, which scale with tile
area (see Map) and carry the `design-check: scaled type` marker.

Reading sizes (the "four agreed sizes"):

| Token | Size | Weight | Where |
|---|---|---|---|
| label | 11 px, Geist Mono, uppercase, letter-spacing .12em (tags .06em) | 600–700 | Section labels ("NEW LEADERS"), table heads, tags (NEW, NEW LEADER, LIVE), change pills, chart ticks and the chart's leader-change label, tab-bar labels, map area labels, `kbd`. |
| detail | 12.5 px | 400–500 | The small line under a row title, facts line under the chart, legend, crumbs' second level, times, map tile titles, "was 44%" lines, chart end names. |
| body | 13.5 px | 500 | Categories and chips, search text, the reading line, range switch, closes line, overtook line, tables, rail rows, bets, sentences in Moving, notes, the seal. |
| title | 15 px | 600 | Row titles, new-leader card titles, Moving's lede. Phone rows too. |

Display sizes:

| Token | Size | Where |
|---|---|---|
| card-heading | 16 px / 650 | Card titles ("Moving now", "Every contender", "Held steady"); chart end values. |
| figure | 19 px / 700 | Chances on rows (desktop and phone), the phone brand name. |
| brand | 21 px / 700 | "Andaaza" in the desktop top bar. |
| market-title | 27 px / 700 | A market page's question. Phone: 27 px too, wrapping. |
| page-title | 30 px / 700 | "Trending", "Moving", "Map" on desktop. |
| page-title-phone | 34 px / 700 | The same, on phone (large title). |
| figure-big | 54 px / 700 | The leader's chance on a market page, both widths. |

Rules: headings `text-wrap: balance`; no italics anywhere; numbers never in a serif; "%" is part of the figure, same
size. The rail's mini rows use 15 px for their figure (title size) so they sit under the 19 px row figures.

---

## Layout

Breakpoint: **below 1000 px is the phone layout**, 1000 px and up is desktop (as today). Zoom 1.25 from 2300 px stays.
Side gutter `--gut: clamp(16px, 1.4vw, 32px)`, plus safe-area insets as today.

Desktop (≥ 1000 px), top to bottom:
1. **Top bar** (glass, floating): `position: sticky; top: calc(14px + env(safe-area-inset-top))`, inset by the
   gutter, height 60 px, radius 22 px, padding 0 14px 0 16px, gap 18 px. Contents left to right: brand (3D drop 30 px
   tall + "Andaaza" + seal, gap 8 px), search (flex 0 1 460px, height 38 px, radius 13 px, `--sunk`, "/" key hint),
   reading line (margin-left auto; dot 7 px + "Read 29 Nov, 05:00 IST · next 05:15"), ₹/$ switch.
2. **Category bar** (glass capsule, floating), 12 px under the top bar, height 46 px, radius 999 px, padding 4 px, gap
   2 px, as wide as its content (it scrolls sideways if the window is narrower; fade the edges as today). Items:
   **Trending · Moving · New · Most traded · Map | areas… | Matches · ★ Following**. Separators: 1 px × 20 px
   `--line`, margin 0 6 px. Item padding 11 px 15 px. Selected: `--ink` fill, white text, radius 14 px (a rounder
   square, not a full pill: the Material "shape changes when selected" idea).
3. **Main**: 18 px under the category bar. Grid `minmax(0,1fr) 360px`, gap 22 px (market page: `1fr 380px`). From
   1500 px the rail is 380 px and Trending's area sections may sit side by side as today (`.cols`); rows inside a list
   are always one column.
4. Footer as today.

Phone (< 1000 px):
1. Status-bar band painted `--bg` (today's `body::before`).
2. **Head** (not glass, scrolls away), padding 4px 18px 0: row 1 = drop 26 px + "Andaaza" 19 px + seal, and on the
   right two 38 px glass circles (₹/$, search). Row 2 = large title (34 px), 14 px above, 4 px below. Row 3 = the
   reading line in 12.5 px: dot + "29 Nov, 05:00 IST · next 05:15".
3. **Chips row**: padding 14px 18px 10px, gap 7 px, scrolls sideways: Trending · Moving · New · Most traded · Map
   (then the areas, as today). Chip: 13.5 px, padding 9px 13px, radius 999, fill `--glass-on` with a 1 px `--line`
   ring; selected = ink fill, white text, radius 13 px.
4. **List** card with 12 px side margins, radius 24 px.
5. **Tab bar**: a floating glass capsule centred at the bottom, `bottom: calc(26px + env(safe-area-inset-bottom))`,
   padding 6 px, gap 2 px. Items Home · Moving · Search · Following; each 22 px icon over an 11 px label, padding
   8px 16px, min-width 70 px, radius 999. Selected: `--glass-on` fill, `--neel` text, inner highlight. **No counts or
   dots on any tab.** Leave 110 px of bottom padding on the page so the capsule never covers the last row.
6. The desktop rail does not show on phones (as today).

---

## Elevation & Depth

Three levels only:
1. **Ground**: `--bg` with blooms.
2. **Surfaces** (`--card`): flat, with a 1 px ring and a whisper of shadow:
   `box-shadow: 0 1px 2px var(--shadow-soft), 0 0 0 1px var(--line)`. Lists, cards, chart card, map card, tables.
3. **Glass** (floating controls only: top bar, category bar, phone circles, tab bar, range switch, map time bar, back
   button):
```css
.glass{background:var(--glass);
  -webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7);
  border:1px solid var(--glass-edge);
  box-shadow:inset 0 1px 0 var(--glass-hi), inset 0 -1px 0 var(--glass-lo), 0 10px 30px -12px var(--shadow);}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:var(--glass-solid)}}
@media (prefers-reduced-transparency:reduce){.glass{background:var(--glass-solid);backdrop-filter:none;-webkit-backdrop-filter:none}}
```
Never put glass behind a number, a chart, a list or a sentence. The dark lower edge (`--glass-lo`) is iOS 27's
"darker edge" that separates glass from busy content.

**Logo tiles (the 3D part).** Same logos as today (`tile()` and `logos.js`), drawn as small glass objects:
```css
.tl{--s:44px;width:var(--s);height:var(--s);border-radius:29%;position:relative;overflow:hidden;display:grid;place-items:center;
  background:linear-gradient(180deg,color-mix(in oklab,var(--c) 72%,var(--white)) 0%,var(--c) 52%,color-mix(in oklab,var(--c) 82%,var(--black)) 100%);
  box-shadow:inset 0 1px 0 color-mix(in oklab,var(--white) 60%,transparent),inset 0 0 0 .5px color-mix(in oklab,var(--white) 35%,transparent),
    inset 0 -3px 5px color-mix(in oklab,var(--black) 16%,transparent),0 1px 1px color-mix(in oklab,var(--black) 8%,transparent),
    0 7px 14px -7px color-mix(in oklab,var(--c) 70%,var(--black));
  transform:perspective(260px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform var(--m-tilt) var(--spring)}
.tl::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(110% 65% at calc(30% + var(--hx,0%)) calc(-5% + var(--hy,0%)),
    color-mix(in oklab,var(--white) 62%,transparent),color-mix(in oklab,var(--white) 8%,transparent) 52%,transparent 60%)}
.tl>svg{width:54%;height:54%;fill:var(--white);filter:drop-shadow(0 1px 1.5px color-mix(in oklab,var(--black) 28%,transparent));position:relative;z-index:1}
```
- `--c` is the brand colour from `BRAND` (brand drawings), the subject colour from `SUBJ_C`, or neutral.
- **Brand drawing**: white drawing on the gradient above (light brand colours keep today's ink drawing).
- **Crest**: tile background `linear-gradient(180deg, var(--white), var(--map-flat))`, crest at 72% contained.
- **Flag**: flag fills the tile (drawn 1.42× and centred, as today); the sheen (`::after`) sits on top.
- **Subject tile** (no logo): background `linear-gradient(180deg, color-mix(--c 10%, white), color-mix(--c 24%,
  white))`, the Reicon outline in `--c`, stroke 1.8, no drop shadow. A tint always means a subject.
- Sizes: 44 px desktop rows, 40 px phone rows, 42 px Moving rows and new-leader cards (38 px phone), 32 px rail and
  Held steady rows, 60 px market header (52 px phone). Radius is always 29% of the side.
- **Tilt**: only with a fine pointer and hover (`(hover:hover) and (pointer:fine)`), never on touch, never with
  reduced motion. On pointer move over a tile: `--ry = x·22deg`, `--rx = −y·22deg`, `--hx = x·40%`, `--hy = y·30%`
  (x, y from −0.5 to 0.5 across the tile). On leave, remove the four properties; the spring brings it back.

**The drop logo** becomes a small glass drop with a water line (a nod to the old gauges). Exact SVG (viewBox
0 0 40 48, drawn 30 px tall on desktop, 26 px on phone); gradient stops use `style="stop-color:var(--drop-1)"` (the
check rejects literal colours in attributes). The `<defs>` live once in an always-rendered, zero-size SVG at the top
of `<body>` (gradients in `display:none` SVGs don't paint in Chrome):
```html
<linearGradient id="dropG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--drop-1)"/><stop offset=".55" style="stop-color:var(--drop-2)"/><stop offset="1" style="stop-color:var(--drop-3)"/></linearGradient>
<linearGradient id="dropW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--drop-water-1)"/><stop offset="1" style="stop-color:var(--drop-water-2)"/></linearGradient>
<radialGradient id="dropH" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--white);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--white);stop-opacity:0"/></radialGradient>
<clipPath id="dropC"><path d="M20 2C20 2 5 19.5 5 30.5a15 15 0 0 0 30 0C35 19.5 20 2 20 2Z"/></clipPath>
<!-- the mark -->
<path d="M20 2C20 2 5 19.5 5 30.5a15 15 0 0 0 30 0C35 19.5 20 2 20 2Z" fill="url(#dropG)"/>
<g clip-path="url(#dropC)"><path d="M0 31q5-3 10 0t10 0 10 0 10 0V48H0Z" fill="url(#dropW)" opacity=".75"/></g>
<ellipse cx="14" cy="24" rx="4" ry="8" fill="url(#dropH)" transform="rotate(22 14 24)"/>
<path d="M20 2C20 2 5 19.5 5 30.5a15 15 0 0 0 30 0C35 19.5 20 2 20 2Z" fill="none" style="stroke:var(--white)" stroke-opacity=".55" stroke-width="1"/>
```
The favicon stays as today (a data URI; exempt).

---

## Shapes

- Corners: list and cards 22 px; phone list 24 px; new-leader cards and "empty" boxes 20 px; map tiles 10 px; the
  top bar 22 px; search 13 px; change pills 7 px; tags 5 px; pills, chips, range switch, tab bar 999 px; selected
  category 14 px, selected chip 13 px; tiles 29%.
- Rows have no corners of their own; they are divided by 1 px `--line` inside a list.
- Dots: reading dot 7 px with a 3 px halo of its colour at 18%; table dots 9 px; chart end dots 4.5 px with a 2 px
  `--card` ring.

---

## Motion & Micro-interaction

Move only when something changed: a reading lands, a page opens, a finger or pointer drags. Tokens on `:root`:
```css
--spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,
  1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1);
--m-state:600ms; --m-tilt:700ms; --m-open:550ms; --m-count:900ms; --m-map:350ms;
--ease-open:cubic-bezier(.2,.9,.25,1.12);
```
`linear()` is ignored by browsers that lack it; give each transition a plain fallback first
(`transition: left 300ms ease; transition: left var(--m-state) var(--spring);`).

| What | How | Fallback |
|---|---|---|
| Category pill, chips, range switch, Moving's window switch | A "thumb" element behind the selected item slides and resizes to it: `left`/`width` over `--m-state` with `--spring`. Text colour swaps at once. | Instant. |
| Row → market page | Same-document view transition. Just before `document.startViewTransition`, set `view-transition-name: qtile` on the row's tile and `qtitle` on its title; after the swap they belong to the page header's tile and `h1`. Clear all names when `finished` settles. Group animation `--m-open` `--ease-open`. Back does the reverse. **Only one element may hold a name at a time.** | Page switches at once. |
| A new reading lands | Each chance that changed counts from its old value to its new one once (`--m-count`, ease-out cubic, `requestAnimationFrame`), rows and the big number only. Unchanged numbers don't move. | New number at once. |
| Tile tilt | See Elevation. Pointer only. | None. |
| Top bar on scroll (desktop) | Inside `@supports (animation-timeline: scroll())`: over the first 80 px of scroll the bar's shadow deepens (`0 10px 30px -12px` → `0 14px 34px -10px`). Nothing else moves. | Static bar. |
| Map replay | Each step repaints tile colours (`background-color` over `--m-map`) and figures; steps every 200 ms. | Steps without colour easing. |
| Reading dot while updating | The existing `pulse` (1.4 s, infinite). The only other loop allowed: a live match's dot. | Static dot. |

Reduced motion, one block, kept at the end of the `<style>`:
```css
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important;animation:none!important}
  ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}
}
```
And in JS one constant, used by every script-driven motion:
`const REDUCE = matchMedia("(prefers-reduced-motion: reduce)");` → skip `startViewTransition`, count-ups, tilt and the
replay timer's easing when `REDUCE.matches`.

---

## Voice & Content Strategy

Plain, short, specific, from the reader's side. The site never speaks to sell, hurry or flatter. Keep today's words
everywhere they exist. New strings, exactly:

- Moving lede (one line, figures in bold):
  - `Since you looked at 23:00 yesterday: **2 new leaders** and **10 moves of 4 points or more**.`
  - The time phrase: same day "at 03:10"; previous day "at 23:00 yesterday"; within 7 days "on Thu at 23:00"; older
    "on 12 Nov at 23:00".
  - Window 24 h: `In the last 24 hours: …`; window This week: `Since last Sunday: …` (the weekday 7 days before the
    reading: "Since last Sunday", "Since last Monday"…).
  - Zero parts: "no new leaders", "nothing moved more than 4 points". One: "1 new leader", "1 move of 4 points or more".
  - Same reading as last time: `Nothing new since you looked at 05:02. The next reading is at 05:15.` plus a text
    button `See the last 24 hours`.
- New-leader card: title = the question (tidied as today); line 1 `**George Russell** overtook Kimi Antonelli`;
  line 2 `16% → 40% · Antonelli 39% → 39%` (the runner-up by last word as `shortName` does).
- Move sentences (template, never free text):
  - rise: `{Leader} rose from 84% to 89%.`
  - fall: `{Leader} fell from 74% to 42%, still ahead.`
  - yes/no: `The chance rose from 5% to 9%.`
  - a leader that is a date, range or number ("By December 31", "Above 45", "<40m"): quoted, `“By December 31” rose from 52% to 91%.`
  - Never "because", never an adjective about the move ("surged", "crashed").
- Held steady row: `{Leader} · 87–89%`.
- Empty states: `No market changed its leader.` / `Quiet. Nothing moved more than 4 points.`
- Moving's explainer card: title `Since you looked`; text `This device remembers when you last opened Andaaza.
  Nothing leaves the device. On a first visit, Moving opens on 24 h.`
- Market page move beside the big number: over the range shown: `▲ 15 pts in 7 days`, `▼ 3 pts in 24 h`,
  `▲ 4 pts since 26 Nov` (younger than the range). The overtook line under it only when the leader changed in a day:
  `▲ George Russell overtook Kimi Antonelli (was 44%)`.
- Chart marks legend: `Leader changed` · `Big bet, sized by money` (each shown only if drawn).
- Chart leader-change label: `{Short} takes the lead` (desktop), `{Short} leads` (phone), `{Short}` = `shortName()`.
- Map legend: `Size: money today · ▼ 16 [ramp] ▲ 16 pts · [ring] new leader`. Time bar: `Now · 29 Nov 05:00` /
  `26 Nov 11:00`, under it `colour: move over the 24 h before`.
- Words never used as controls: Buy, Sell, Bet, Trade, Wager, Deposit, Cash out, Sign up, Predict, Yes, No.
  Never anywhere: Hurry, Last chance, Closing soon, Ends in, Don't miss, Hot, 🔥.

---

## Components

All class names below are suggestions that fit today's code (`row()`, `rr()`, `tile()`, `chart()`, `openMarket()`);
keep today's names where they exist.

### Row (lists: Trending, areas, New, Most traded, Matches, Following, search)
Grid `44px minmax(0,1fr) 96px 62px`, gap 14 px, padding 11px 16px, divider 1 px `--line`.
- Tile 44 px.
- Title 15/600, one line with ellipsis on desktop, two lines (clamp) on phone. ★ (`--mari`) before must-haves and
  follows.
- Small line 12.5 px muted, ellipsis: tags first (`NEW` filled marigold; `NEW LEADER` outlined ink; `LIVE` ink fill),
  then **leader** (ink 600), then on desktop runner-up + chance and `₹47L today`. Match rows as today
  ("Today 06:30 · Thunder", live score).
- Week line 96×30 desktop, 56×30 phone, `--spark` 1.5 px, end dot 2.2 px. Today's rules stay: never stretched (min
  20-point span), dashed faint line until loaded.
- Figure column: chance 19/700 right-aligned; under it the change pill (5 px gap): `+27` up, `−4` down (true minus),
  `0` flat; "new" when there is no day-ago price.
Phone: grid `40px minmax(0,1fr) 56px 52px`, gap 11 px, padding 10px 12px.

### Rail card (desktop: Moving now, Most traded today, Held steady)
Card padding 14px 16px 6px, title 16/650 with a 13.5 px `--neel` "All" on the right. Mini rows: tile 32 · title 13.5
(ellipsis) over leader 12.5 · figure 15/700 + pill (Moving now: change; Most traded: `₹23Cr` in a flat pill).

### Change pill
Geist Mono 11/600, padding 3px 6px, radius 7 px; up/down/flat colours from tokens. The only green/red on rows.

### Tags
11 px mono 600, letter-spacing .06em, padding 2px 4px, radius 5 px, margin-right 6 px. `NEW` = marigold fill, white
text. `NEW LEADER` = 1 px ink outline, ink text, no fill. `LIVE` = ink fill, white text (**not red**).

### Glass range switch / window switch
Glass capsule, padding 4 px, items 13.5/600 padding 9px 14px, thumb ink with white text, spring.

### New-leader card (Moving)
Card radius 20 px, padding 14px 16px, flex gap 14 px: tile 42 · text (title 15/600 wrapping; line 1 13.5;
line 2 12.5 muted) · slope 64×40 · figure 19/700 + pill (change over the window). Two per row on desktop (one per row
if alone or on phone).

### Slope (Moving)
Two points, then and now. Leader: `--spark` 2 px line, hollow start dot (r 3.4, `--card` fill, 1.6 px stroke), filled
end dot (r 4). Runner-up (new-leader cards only): `--slope-other` 1.6 px, dots r 3/3.2. Vertical scale = the values'
range padded to at least 20 points. 64×34 on desktop move rows, 44×34 on phone.

### Dumbbell (Map's Biggest shifts)
Drawn by `dumbbell()`, marked `// design-check: direction colour`. Track 4 px `--line`; segment between then and now in up/down at 45%; hollow dot at then (r 5), filled dot at now
(r 5.5), scale 0–100.

### Chart card (market page)
`--card`, radius 22, padding 10px 8px 6px. Inside, today's chart (`chart()`), restyled:
- Grid lines `--line`, dashed 2 4 except the 0% line; y labels 11 px mono muted inside on the left; x ticks 11 px mono.
- Y range 0 to the next 20 above the max (0/20/40/60 for Qatar).
- Two contenders drawn (as today), 2.2 px, colours `--c1`, `--c2`; end values 16/700 in the line colour, end names
  12.5/600 ink under them; labels pushed apart to at least 34 px.
- **Leader-change mark (new):** find the last time, within the range shown, that today's leader's line rose above
  the other drawn line and then stayed above to the end. If there is one: a 1.2 px dashed (3 3) vertical line in
  `--mari` from the top of the plot to the x-axis, and a label pill in `--mari` (radius 6, height 20, white 11 px
  600 text) ending at the line (starting at it if it would run off the left). No mark if the leader didn't change in
  the range. At most one mark.
- **Big bets** (already drawn today as circles): keep, `fill` contender colour at 16%, stroke at 50%, radius
  `4 + √cash / 9`.
- Legend line under the plot, 12.5 px muted, gap 16 px: a 2×12 px marigold bar + "Leader changed"; an 11 px circle
  + "Big bet, sized by money". Each item only if it is drawn.

### Contender table (market page)
Card "Every contender": head row 11 px mono labels CONTENDER · 24 H · CHANCE; rows 13.5 px, 10 px padding, divider;
dot 9 px (`--c1`, `--c2` for the two drawn, `--c-rest` otherwise), name 600, change pill, chance 700 right-aligned.

### Big bets list (market page)
Card, rows 13.5 px: `₹84,165 against **Max Verstappen** at 10%` · right: `29 Nov 00:30` in 12.5 px mono muted.

### Map tile
See Screen 4.

---

## Screen 1 · Home (Trending)

Desktop (1280 × 820 viewport in the mockup):
```
┌ glass top bar ──────────────────────────────────────────────────────────────────────┐
│ [drop] Andaaza [अंदाज़ा]   [⌕ Search markets, people, teams      /]   ● Read 29 Nov, 05:00 IST · next 05:15  [₹|$] │
└──────────────────────────────────────────────────────────────────────────────────────┘
 ( Trending | Moving  New  Most traded  Map │ World & India  Tech  Sport  Money  Screen │ Matches  ★ Following )
 Trending  Sun 29 Nov · 10 markets                                   ┌ Moving now        All ┐
 ┌ list ─────────────────────────────────────────────────────────┐   │ 5 mini rows           │
 │ [G] ★ Which company has best AI model end of 2026?   ~~~~  79% │   └───────────────────────┘
 │     Google  Anthropic 18% · ₹47L today                     −1 │   ┌ Most traded today All ┐
 │ … ten Trending rows, then each area's top five as today …     │   │ 5 mini rows           │
 └───────────────────────────────────────────────────────────────┘   └───────────────────────┘
```
- Page title row: "Trending" 30/700 + 13.5 px muted "Sun 29 Nov · 10 markets", baseline-aligned, gap 12 px, margin
  6px 0 14px 4px. (Today's Trending has no visible title; the large title is new and also used for every category.)
- Everything else on Home is today's content and order.

Phone (390 × 844): head (drop, Andaaza, seal; ₹ and search circles) → large title "Trending" → reading line → chips
→ list → floating tab bar (Home selected). Tapping a row opens the market page with the view transition.

---

## Screen 2 · Moving (with "Since you looked")

Desktop:
```
 Moving  ( Since you looked 23:00 | 24 h | This week )
 Since you looked at 23:00 yesterday: 2 new leaders and 10 moves of 4 points or more.
 NEW LEADERS                                              2     ┌ Held steady      ±3 pts ┐
 ┌ card ───────────────────────┐ ┌ card ──────────────────────┐ │ 6 mini rows              │
 │[F1] Qatar Grand Prix   ╱  40%│ │ … second new leader …      │ └──────────────────────────┘
 │ George Russell overtook…  +25│ └────────────────────────────┘ ┌ Since you looked         ┐
 └─────────────────────────────┘                                 │ This device remembers…   │
 BIGGEST MOVES                                           10      └──────────────────────────┘
 ┌ list: up to 7 move rows, then "Show all 10" ─────────────────┐
```
- Header row: "Moving" 30/700 + the window switch, gap 16 px, wrap allowed.
- Window switch items: `Since you looked` + a 11 px mono time at 70% opacity (`23:00`, or `Thu`, or `12 Nov`) · `24 h`
  · `This week`. On phone the time is dropped.
- Lede 15 px muted with bold ink parts, margin 12px 0 4px 4px.
- Section labels 11 px mono uppercase muted with the count on the right, margin 16px 6px 10px.
- New leaders: up to 4 cards desktop (2 per row), 2 on phone; then a text button `Show all N` if more.
- Biggest moves: list card, up to 7 rows desktop, 5 phone, then `Show all N`. Move row: tile 42 · (question 12.5
  muted over the sentence 13.5/500 ink) · slope 64×34 · figure 19 + pill. Ranked by |change| × ln(money today + 10).
- Right rail: Held steady (6 rows, busiest first) and the explainer card.
- Phone: head with large title "Moving" → switch (padding 12px 14px 0) → lede (13.5 px, margin 10px 18px 0) → sections
  with 12 px side margins → tab bar with Moving selected. **No count, dot or badge on the Moving tab or category.**

### Data rules (no AI, no new server work, no extra writes)

Three windows. The switch opens on **Since you looked** when there is an earlier visit recorded on this device,
otherwise on **24 h** (and the "Since you looked" item is hidden, not disabled).

**24 h** = exactly today's Moving: `V.movers` from the reading, and new leaders from today's New leader rule (the
reading's day-ago prices). No change in logic.

**Since you looked** compares the current reading with a snapshot this device saved at the end of its last visit:
- Key `andaaza:seen`, value
  `{"v":1,"at":"<reading generated_at>","saved":<ms>,"m":{"<id>":[["Name",prob],["Name",prob],["Name",prob]]}}`, the
  top three outcomes of every non-match market in that reading (about 10 KB). Read and write through today's
  `store` helper (try/catch; storage can be missing).
- **When it is saved:** on `visibilitychange` to hidden and on `pagehide`, only if the page has been visible for at
  least 60 s in total during this visit and a reading is shown. A glance doesn't reset the comparison.
- **Read once per visit.** On load, the snapshot is read into memory (`BASE`) and used for the whole visit, even
  after a new snapshot is written at the end.
- If `BASE.at` equals the current reading's `generated_at`: the "same reading" lede and its `See the last 24 hours`
  button; no lists.
- For each market in both: `then` = the snapshot's price for the outcome that leads now (if that outcome was in the
  snapshot's top three), else skip the move.
  - **New leader** when the snapshot's leader differs from today's leader, today's leader is ≥ 1 point ahead of the
    runner-up, contenders are names (no digits), and chances add to ≤ 105%: the same rule as today's New leader tag.
  - **Move** when |now − then| ≥ 4 points and the market passes today's movers eligibility (traders agree: spread
    ≤ 4; weekly/monthly rankings excluded). If the reading doesn't carry what the page needs to know that, add a
    boolean `mo` per card in `lib/consensus.js` with the same test `V.movers` uses (no new writes; it rides in the
    reading).
  - **Held steady**: |now − then| ≤ 3, chance > 3%, busiest first.
- Markets that weren't in the snapshot are left out (they are under New).

**This week** uses the week lines the page already loads (`/api/history?r=SPARK`): `then` = the first point of the
leader's week line. For new leaders it needs the runner-up's week line too: load those keys (one or two more SPARK
requests, the same for every visitor so the edge cache answers) only when This week is opened. Same thresholds.

Everything happens in the browser from data the page already has. If storage is unavailable, Since you looked simply
never appears.

---

## Screen 3 · A market page (Qatar Grand Prix in the mockup)

Desktop: a crumb row (glass back circle 38 px + `Sport › Formula 1` 13.5 px muted), then the main grid `1fr 380px`.
```
 (‹) Sport › Formula 1
 [F1]  Qatar Grand Prix: Driver Winner                         ┌ Every contender ───────────┐
 📅 Closes Sun 6 Dec, US time · in 8 days                       │ ● George Russell   +27  40% │
 40%  George Russell  ▲ 15 pts in 7 days                       │ ● Kimi Antonelli    −4  39% │
 ▲ George Russell overtook Kimi Antonelli (was 44%)             │ ● Max Verstappen   −13   8% │
 ┌ chart card ─────────────────────────── [Russell takes the lead]┐ │ ● Lando Norris      −6   8% │
 │ 60% ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┊┄┄  40% Russell  │ └────────────────────────────┘
 │ …two lines, bets as faint circles…           ┊    39% Antonelli│ ┌ Big bets this week ────────┐
 │ 23 Nov  24 Nov  25 Nov  26 Nov  27 Nov  28 Nov  29 Nov         │ │ 5 rows                     │
 │ ▌Leader changed   ○ Big bet, sized by money                    │ └────────────────────────────┘
 └────────────────────────────────────────────────────────────────┘
 ( 1H  6H  1D [1W] 1M  All )
 ₹44L today · ₹68L traded in all · Polymarket ↗ · prices to 05:00 IST
 … then today's sections in today's order: live score, In the news, More in Formula 1 …
```
- Header: tile 60 px (phone 52) + question 27/700, gap 14 px, margin-top 16 px.
- Closes line 13.5 px muted with a 16 px calendar icon, margin-top 12 px (today's wording and rules).
- Big row (margin-top 18, gap 12, baseline): figure 54/700 in `--c1`; leader 19/650; the move over the range in
  13.5 px mono `--up`/`--down`.
- Overtook line 13.5 px, margin-top 8, the arrow and new leader's name in `--up` 600 (only when the leader changed in
  a day, as today).
- Chart card margin-top 16; range switch (glass) margin-top 12; facts line 12.5 px muted margin-top 12.
- Opens on **1W** (a match near kick-off: 6H), as today. The change beside the big number follows the range.
- Phone: crumb row with glass back → header (52 px tile, 27 px title wrapping) → closes → big row (wraps) → overtook
  line → chart card (12 px side margins) → range switch → contender table card → the rest. Tab bar visible, none
  selected.

---

## Screen 4 · Map

Address `#map`. Desktop category "Map" after Most traded; phone: the "Map" chip (not a tab).

Desktop: header row = "Map" 30/700 + `39 markets` 13.5 muted, and on the right the legend (12.5 px muted: `Size:
money today · ▼ 16 [120×8 ramp] ▲ 16 pts · [12 px marigold ring] new leader`). Below: the map card (padding
10px 12px 12px) and 12 px under it the glass time bar. Rail: "Biggest shifts" card (24 h), 6 rows.
Phone: head with large title "Map" and, as its reading line, `Size: money today · colour: 24 h move · ring: new
leader` (the last part in `--mari-ink`) → chips with Map selected → map card (12 px margins, padding 6) → time bar →
Biggest shifts (2 rows) → tab bar (Home selected).

**Which markets:** every market in the reading (not matches), busiest first by money traded today, at most 9 per area,
only those with at least 5 week-line points. (39 in the mockup.)

**Layout (squarified treemap, about 60 lines, no library):**
1. Group by area (World, Tech, Sport, Money, Screen; Misc too if present). Area weight = Σ (money today)^0.55.
2. Squarify the areas into the map box: desktop width = the card's inner width, height 474 px; phone 354 × 330.
3. In each area box: a 22 px label strip (`WORLD ₹38Cr today`, 11 px mono uppercase muted, the amount in normal case),
   then squarify its markets (weight (money today)^0.55) into the rest with a 3 px inset; each tile drawn 4 px smaller
   than its cell (2 px gap each side), radius 10.
4. Tile content by size (area = w×h in px): **big** (area > 15000 and w > 120): question 12.5/600 two lines; `NEW
   LEADER` (11 px mono, `--mari-ink`) if so; at the foot the leader 11 px `--ink2` and the chance at
   `clamp(13, √area / 6, 32)` px (phone `/5.5`, max 24) with the 24 h change in 11 px mono (`▲26`). **Mid** (area >
   5200 and w > 74): question 11 px two lines + chance at min(that size, 20). **Small** (w > 30 and h > 22): chance
   12.5 px only. Smaller: colour only. The scaled figure sizes carry the `design-check: scaled type` marker.
5. Tile colour (`mapTint(d)`, d = the leader's change in points over 24 h; mark the function
   `// design-check: direction colour (map tint)`): |d| < 1 or unknown → `--map-flat`; otherwise
   `color-mix(in oklab, var(--map-up|--map-down) p%, var(--map-flat))` with t = min(1, |d|/16) and p = 16 + 46·t^0.8.
   Text is always ink.
6. A new leader (same rule as everywhere) gets `box-shadow: inset 0 0 0 2px var(--mari)`.
7. Tap or click a tile: opens its market page. `title` attribute = the full question.

**Time bar** (glass, radius 18, padding 8px 14px 8px 8px): a 36 px ink play button with a white triangle, a range input
(accent `--mari`) with one step per week-line point (28 for a week of 6-hourly points), and on the right `Now · 29 Nov
05:00` (12.5/600) over `colour: move over the 24 h before` (11 px muted). Dragging repaints colours and chances to
that moment (chance = the leader's week-line value then; change = against 4 points earlier). Play runs from the
start of the week to now at 200 ms a step; pressing it again stops. Sizes don't change while scrubbing (money today
has no history). No new requests.

**Biggest shifts** rows: question 13.5 (ellipsis); line 12.5 muted: `New leader · ` (mari-ink, if so) + leader, and on
the right `17% → 94%` (12.5 mono 600 ink); dumbbell 326 px wide (phone 330), scale 0–100.

---

## Fallbacks

| Missing | What happens |
|---|---|
| `backdrop-filter` | Glass becomes `--glass-solid`. |
| Reduce Transparency | Same. |
| View transitions | Pages switch at once. |
| `linear()` easing | The plain fallback easing. |
| `animation-timeline` | Static top bar. |
| `color-mix()` (pre-2023 browsers) | Give tiles and map tints a plain fallback first: tiles `background: var(--c)`, map tiles `background: var(--map-flat)`. |
| Fonts | System sans and mono, same layout (as today). |
| logos.js | Today's subject tiles. |
| Week lines | Faint dashed line on rows; This week and the Map time bar are hidden; the map still draws (today's colour from the reading's day-ago price). |
| localStorage | No Since you looked; Moving opens on 24 h; ₹ default as today. |
| An exchange | As today: red dot, sections left out. |

---

## Do's and Don'ts

Do:
- Name the leader under every big number, and the window of every change.
- Keep glass to floating controls; keep numbers on `--card`.
- Use tokens for every colour and the closed type scale for every size.
- Respect `prefers-reduced-motion` and `prefers-reduced-transparency`.
- Keep the Moving tab and every category free of counts and dots.
- Run `npm run check:design` before every commit that touches `public/index.html`.

Don't:
- Add buy, sell, bet, trade, Yes or No buttons, or any link styled as a button to an exchange.
- Add countdowns, "closing soon", streaks, badges with numbers, confetti, flames, "hot".
- Use green or red for anything but the direction of a change (the reading dot's red "a source is down" and green
  "all fine" are the only, existing, exception).
- Use a red LIVE tag.
- Put glass behind text, numbers or charts.
- Mark a chart where nothing with a cause happened (numbered swing markers were removed on purpose).
- Add WebGL, 3D model files, Lottie, a framework, Tailwind, or a build step.
- Bring back two columns of rows, Day/Night/Retro, or the water gauges.

---

## Design check (`npm run check:design`)

Borrowed from the idea behind shadcn's lint (a linter that catches design-system drift before it ships), rebuilt for a
page with no framework: **one Node script of our own, no dependencies, run by hand.** It never runs on the live site,
in an API, in a build, or on a schedule. If it breaks or is deleted, the site is unaffected.

**Files**
- `scripts/design-check.mjs` (new, ES module, Node ≥ 22, only `node:fs`, `node:path`, `node:url`).
- `package.json` scripts: add `"check:design": "node scripts/design-check.mjs"` and change `"check"` to
  `"node scripts/design-check.mjs && node scripts/check.mjs"` (the design check is offline and takes well under a
  second; the market read runs only if it passes).
- Checks `public/index.html` (a constant `FILES` list at the top of the script so `hidden.html`/`credits.html` can be
  added later). `public/logos.js` and `public/marks/` are generated and never checked.

**Where its numbers come from:** it reads this file's front matter (between the first two `---` lines) with a small
line parser (two-space indentation, `key: value`, quoted strings; the front matter is written to stay that simple):
- `colors.*` → the allowed tokens `--<name>` and their values.
- `typography.*.fontSize` → the allowed font sizes (11, 12.5, 13.5, 15, 16, 19, 21, 27, 30, 34, 54 px).

**What it scans:** the `<style>` contents (CSS), `style="…"` attributes and SVG presentation attributes in the HTML, and
the `<script>` contents (JS template strings and inline styles). It skips: everything between `ICONS:BEGIN` and
`ICONS:END`; the `<link rel="icon">` data URI; `<meta name="theme-color">` (but checks it equals `--bg`); and any table
introduced by `// design-check: colour table` (the object literal that follows, to its closing `};`).

**Escape hatch:** a line ending in `/* design-check: allow <reason> */` or `// design-check: allow <reason>` is skipped
for one rule-hit on that line. The reason is required (no reason = a problem). The summary prints how many allows
exist, so they stay rare.

**Rules**

| ID | Name | Flags | Passes |
|---|---|---|---|
| DC1 | colour-literal | Any colour written outside the `:root{…}` block: `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`, `rgb(`, `rgba(`, `hsl(`, `hsla(`, `hwb(`, `lab(`, `lch(`, `oklab(`, `oklch(`, `color(`, and CSS named colours as values (`white`, `black`, `red`, `green`, `blue`, `orange`, `gray`, `grey`, `silver`, `gold`, `pink`, `purple`, `yellow`, `navy`, `teal`) in CSS declarations, `style` attributes, SVG `fill`/`stroke`/`stop-color`/`color` attributes, and JS strings. | `var(--token)`, `transparent`, `currentColor`, `inherit`, `none`, `url(#id)`; exempt regions above. |
| DC1b | unknown-token | `var(--x)` where `--x` is defined nowhere in the file's CSS (catches typos). | Defined custom properties, including component-level ones like `--c`, `--s`, `--rx`. |
| DC1c | token-drift | A colour token in `:root` whose name or value differs from the front matter, or a front-matter colour missing from `:root`. Values compare case-insensitively with spaces removed; `0.08` equals `.08`. | Exact match. |
| DC2 | direction-colour | `--up`, `--down`, `--upbg`, `--downbg`, `--map-up`, `--map-down` used in a CSS rule whose selector has none of `.chg`, `.up`, `.dn`, `.mv`, `.over`, `.dumb`, `.ramp`, `.mp`, `.dot`; or anywhere in the script outside a function marked `// design-check: direction colour` (the marked block runs from the marker to the next line that starts at column 0 after the function's opening line). | Change pills, up/down text, the move line, the overtook line, dumbbells, the map legend ramp and tiles, the reading dot, the marked `mapTint()` and `dumbbell()` functions. |
| DC3 | type-scale | A font size not in the allowed set: `font-size: Npx`, the size inside a `font:` shorthand, SVG `font-size="N"`, and JS inline `font-size:Npx`. Also any font size in `em`, `rem`, `%`, `vw`, or keywords (`small`, `larger`…). A JS template size like `${fs}px` is a problem unless the line (or the line above) carries `design-check: scaled type`. | Sizes from the front matter, `var(--t-…)` tokens if introduced, `inherit`. |
| DC4 | no-sales | Inside `<button>…</button>`, `<a>…</a>`, `aria-label="…"`, `title="…"`, `value="…"` of inputs, and `placeholder="…"` (literal text, not `${…}` data): the words buy, sell, bet, bets, betting, wager, trade, trading, deposit, withdraw, "cash out", "sign up", "place order", predict, or a control whose whole text is Yes or No. Anywhere in literal text (HTML text and JS template literal text): hurry, "last chance", "closing soon", "ends in", "don't miss", "act now", "limited time", 🔥, ⏰, and the word hot as a label. | Headings and paragraphs ("Big bets this week", "it takes no bets"); market titles from data. |
| DC5 | reduced-motion | (a) The CSS has no `@media (prefers-reduced-motion:reduce)` block containing both `animation:none` and `transition:none` for `*` and an `animation:none` for `::view-transition-group(*)`. (b) `animation` with `infinite` in a rule whose selector has neither `.dot` nor `.live`. (c) `animation-timeline` outside `@supports (animation-timeline: scroll())`. (d) In the script, `startViewTransition(`, `.animate(`, or `requestAnimationFrame(` without `REDUCE` on the same line or the 3 lines before (a non-motion `requestAnimationFrame` may carry `// design-check: not motion`). (e) The script uses any of those but never defines `REDUCE = matchMedia("(prefers-reduced-motion: reduce)")`. | The block in "Motion"; the pulse on `.dot.wait`; guarded JS. |

**Output** (plain text, one line per problem, sorted by line):
```
public/index.html:412  DC1  colour-literal   "#e50b14" outside :root. Use a token from DESIGN.md.
public/index.html:633  DC4  no-sales         button text "Trade" (line 633). Andaaza never asks anyone to trade.
design-check: 2 problems, 3 allows (DESIGN.md alpha, 43 colour tokens, 11 sizes)
```
Exit code 1 when there are problems, 0 when clean (`design-check: clean, 3 allows`). Exit code 2 when DESIGN.md or the
page can't be read or the front matter can't be parsed, with a one-line reason.

**Self-test:** `node scripts/design-check.mjs --self-test` runs small fixtures kept inside the script, at least one
flagging and one passing case per rule (for example: `color:#fff` outside `:root` → DC1; `<button>Buy</button>` → DC4;
`<h3>Big bets this week</h3>` → clean; `font-size:14px` → DC3; `.chg.up{color:var(--up)}` → clean; `.tag{color:var(--up)}`
→ DC2; `@keyframes` without the reduce block → DC5), and prints `self-test: N passed` (exit 1 if any fail). Run it
after any change to the script.

**Today's page will fail it** (literal colours in the footer's Instagram gradient and heart, a few `#000`/`#fff`, sizes
like 9.5, 10, 14, 18, 28, 48, 84 px). Part of the build is making it pass: move colours to tokens or the colour
tables, use the closed scale, and give the Instagram gradient and the heart `design-check: allow` with the reason
"brand colours of a third party".

---

## Build order (for the session that implements this)

Work on a branch, small commits, each with laptop (1280, 1440), phone (390) and 2560 screenshots, checked against the
mockup at the same widths. Preview on Vercel before anything reaches the live site; Parth approves the preview.

1. **Design check first.** `scripts/design-check.mjs` + self-test + `package.json`. Commit with today's page failing
   (list the count in the commit message).
2. **Tokens and type.** Replace `:root` with the front-matter tokens (rename today's `--acc` uses to `--neel`; today's
   `--up #178149`/`--down #c8372c` become the new values), the page ground with blooms, the closed type scale. Make
   DC1/DC1c/DC3 pass.
3. **Glass chrome.** Top bar, category bar (with Map), phone head with large title, chips, floating tab bar, ₹/$, the
   3D drop. Fallbacks for blur and reduced transparency.
4. **Tiles.** The 3D tile, all four kinds, sizes, tilt.
5. **Rows, rail, tags, pills.** LIVE becomes ink. DC2 passes.
6. **Motion.** Spring thumbs, view transition row ↔ market page, count-up on a new reading, scroll shadow, the
   reduced-motion block and `REDUCE`. DC5 passes.
7. **Market page.** Layout, 1W default kept, change over range, the leader-change mark and the legend line.
8. **Moving.** Window switch, the `andaaza:seen` snapshot (60 s rule, read once per visit), 24 h unchanged, This
   week with runner-up week lines loaded on demand, sentences, empty and same-reading states, the explainer card. Add
   `mo` to cards in `lib/consensus.js` only if needed.
9. **Map.** `#map`, squarify, tints, ring, time bar, Biggest shifts, phone bands.
10. **Docs.** Update `CLAUDE.md` (design section: point here; record what changed), README (how to run the check).

## QA before saying "done"

- `npm run check:design` clean; `--self-test` passes; `npm run check` still reads the markets.
- Screenshots at 390, 1280, 1440, 1920, 2560 of Home, Moving (all three windows, and the first-visit state with
  storage cleared), a market page (an outright like Qatar GP, a yes/no market, a live match, a Manifold market with no
  history) and Map (now, mid-replay). Compare with `design/andaaza-2027-final.html` at the same widths.
- Measure, don't eyeball: the top bar's height (60), the category pill's position, row heights, tile sizes and
  radii, the type sizes in computed styles (only the allowed set appears).
- Reduced motion on: no transitions, no view transitions, no count-ups, no tilt. Reduced transparency on: solid bars.
- Blur unsupported (simulate by removing the `backdrop-filter` rule): bars readable.
- First paint with data still under 3 s on a throttled phone profile; nothing new blocks it (no new fetches at load;
  runner-up week lines only when This week opens).
- A real iPhone/Safari check of the glass and the view transition (Chromium is all the sandbox has).
- Nothing on any screen asks the reader to buy, bet, trade or hurry.
