---
name: 建中班聯會 cksc.tw
description: The front of a 建中 classroom in the current term's colours; public site and admin console of 臺北市立建國高級中學班聯會.
colors:
  term-purple: "#775c7f"
  tint-hover: "#5f4a66"
  term-gold: "#e3cb80"
  term-gold-hover: "#ecd894"
  board: "#4a3852"
  board-deep: "#3b2c42"
  chalk: "#f4f1ea"
  chalk-2: "rgba(244, 241, 234, 0.8)"
  chalk-3: "rgba(244, 241, 234, 0.5)"
  chalk-line: "rgba(244, 241, 234, 0.55)"
  ground: "#f4f1ea"
  paper: "#fdfcf9"
  paper-sunk: "#ece7df"
  ink: "#261d2b"
  ink-2: "#5a4e61"
  ink-3: "#8a7f90"
  rule: "rgba(38, 29, 43, 0.12)"
  rule-strong: "rgba(38, 29, 43, 0.24)"
  fill: "rgba(38, 29, 43, 0.06)"
  fill-strong: "rgba(38, 29, 43, 0.12)"
  tint-soft: "rgba(119, 92, 127, 0.12)"
  pressed: "rgba(119, 92, 127, 0.08)"
  on-tint: "#ffffff"
  magnet-executive: "#c0492f"
  magnet-legislative: "#3f6fa8"
  magnet-judicial: "#d9a93a"
  magnet-neutral: "#8d6f96"
  danger: "#b3261e"
  danger-soft: "rgba(179, 38, 30, 0.1)"
  success: "#2e7d4f"
  success-soft: "rgba(46, 125, 79, 0.12)"
  warning: "#9a5b00"
  warning-soft: "rgba(217, 169, 58, 0.2)"
typography:
  display:
    fontFamily: "Noto Sans TC, -apple-system, BlinkMacSystemFont, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "96px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.02em"
  page-title:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "60px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "0.04em"
  countdown:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "96px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title1:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
  title2:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.02em"
  title3:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.02em"
  group-header:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.3
  stamp:
    fontFamily: "LXGW WenKai TC, Kaiti TC, BiauKai, DFKai-SB, serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "0.08em"
  notice-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.45
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  reading:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.8
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
  stamp: "3px"
  badge: "4px"
  card: "6px"
  control: "6px"
  sheet: "8px"
  pill: "999px"
  full: "50%"
spacing:
  gutter: "20px"
  gutter-regular: "40px"
  row-y: "12px"
  row-x: "18px"
  stack: "28px"
  group: "32px"
  section: "48px"
  section-regular: "80px"
  header: "60px"
  header-regular: "68px"
  board-grid: "60px"
components:
  button-filled:
    backgroundColor: "{colors.term-purple}"
    textColor: "{colors.on-tint}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-filled-hover:
    backgroundColor: "{colors.tint-hover}"
  button-gray:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-gray-hover:
    textColor: "{colors.term-purple}"
  button-tinted:
    backgroundColor: "{colors.tint-soft}"
    textColor: "{colors.term-purple}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-plain:
    textColor: "{colors.term-purple}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "44px"
  button-plain-hover:
    backgroundColor: "{colors.tint-soft}"
  button-destructive:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-small:
    padding: "0 14px"
    height: "34px"
  button-complaint:
    backgroundColor: "{colors.term-gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  button-complaint-hover:
    backgroundColor: "{colors.term-gold-hover}"
  term-capsule:
    textColor: "{colors.term-gold}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "30px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px 0 10px"
    height: "38px"
  chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  segmented-option:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "36px"
  segmented-option-pressed:
    backgroundColor: "{colors.term-purple}"
    textColor: "{colors.on-tint}"
  segmented-option-board-pressed:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.board}"
  badge:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.badge}"
    padding: "0 8px"
    height: "22px"
  badge-tint:
    backgroundColor: "{colors.tint-soft}"
    textColor: "{colors.term-purple}"
  badge-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
  badge-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
  magnet:
    backgroundColor: "{colors.magnet-neutral}"
    rounded: "{rounded.full}"
    size: "22px"
  magnet-executive:
    backgroundColor: "{colors.magnet-executive}"
  magnet-legislative:
    backgroundColor: "{colors.magnet-legislative}"
  magnet-judicial:
    backgroundColor: "{colors.magnet-judicial}"
  notice-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.notice-title}"
    rounded: "{rounded.none}"
    padding: "28px 20px 18px"
  notice-slip-hover:
    textColor: "{colors.term-purple}"
  notice-slip-pinned:
    padding: "23px 20px 18px"
  pin-stamp:
    textColor: "{colors.term-purple}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "1px 7px"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
  page-title-band:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    typography: "{typography.page-title}"
    padding: "116px 0 60px"
  site-header-solid:
    backgroundColor: "{colors.board-deep}"
    textColor: "{colors.on-tint}"
    height: "68px"
  site-footer:
    backgroundColor: "{colors.board-deep}"
    textColor: "{colors.chalk}"
    padding: "72px 0 48px"
  footer-link:
    textColor: "{colors.chalk-2}"
    padding: "7px 0"
  group:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
  row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "12px 18px"
    height: "48px"
  row-hover:
    backgroundColor: "{colors.pressed}"
  index-row:
    textColor: "{colors.ink}"
    typography: "{typography.title3}"
    padding: "16px 2px"
  index-row-hover:
    textColor: "{colors.term-purple}"
  form-row:
    padding: "6px 18px"
    height: "52px"
  form-row-focus:
    backgroundColor: "{colors.tint-soft}"
  input:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "6px 0"
    height: "38px"
  switch:
    backgroundColor: "{colors.fill-strong}"
    rounded: "{rounded.pill}"
    width: "48px"
    height: "28px"
  switch-on:
    backgroundColor: "{colors.term-purple}"
  sheet:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    width: "560px"
  sheet-bar:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    typography: "{typography.group-header}"
    height: "58px"
  notify:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
  calendar-leaf:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.badge}"
    width: "56px"
  branch-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "36px 28px 28px"
  members-plate:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.card}"
    padding: "12px 28px"
  admin-sidebar:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    width: "264px"
  admin-side-link:
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "44px"
  admin-side-link-active:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.board}"
---

# Design System: 建中班聯會 cksc.tw

## Overview

**Creative North Star: "The Classroom Front Board"**

The site reads like the front of a 建中 classroom. You come in under 紅樓: a full-bleed photograph of the red building with a transparent bar over it. Below it is the warm wall, where paper notices are posted, each marked with a small dot in its branch's colour. Then comes the chalkboard: purple, faintly gridded, with today's date written down its right edge and 「還有 N 天」 to the next event, the way every class counts down to 學測. A board is paint and chalk only and ends on its own edge, and the footer is the last board. Staff work in the same room. The admin console's sidebar is a strip of board, and the work happens on paper beside it.

The identity comes from the term and changes with it. The 81st term's logo (`src/assets/brand/logo-81.webp`: logo purple, logo gold, and a gold line drawing of 紅樓) supplies the board colour, the one interactive tint, the gold of chalk headings and the 紅樓 drawing that sits faintly on the boards like an old lesson not quite erased. A new term brings a new logo. The system is built so the next term's colours replace these two, and the rest of the room stays as it is.

Two looks are rejected on purpose. The first is the previous site, which looked like iOS Settings: coloured icon tiles, grey grouped lists, dark mode, cramped and generic, with nothing of 建中 in it. The second is the default government-portal front: a banner carousel over a uniform grid of rounded image cards. Both go on the Don't list below.

**Key Characteristics:**
- Light only: a warm wall (`ground`), paper notices (`paper`) and aubergine boards (`board`) with chalk-white and gold writing.
- Two hands: LXGW WenKai TC for anything written on a board or used as a heading; the device's own sans for everything you read.
- Paper hangs slightly crooked; a branch-coloured dot (or, on the branch cards, a coloured top edge) names its branch. Nothing pins it up.
- On public pages, state is marked by hand: a stamp, a chalk ring, a gold underline. Status badges belong to the admin console.
- Boards are bare painted surfaces with no trim, no tray and no imitation materials. The 紅樓 line drawing is ghosted on them, except the footer, whose logo already shows it.
- Public pages are for reading and the admin console is for operating. Both use the same tokens.

## Colors

A warm paper-and-chalk palette. One term colour carries every interaction, and three magnet colours carry the three branches.

### Primary: the term's colours
- **Logo Purple** (`term-purple`, #775c7f): the one interactive tint on paper. Use it for links, filled buttons, pressed segmented options, switches, the pinned notice's top edge and stamp, focus (as `rgba(119, 92, 127, 0.55)`), the caret and `accent-color`. It is 5.1:1 on `ground` and 5.7:1 on `paper`; white type on it is 5.8:1. Hover darkens it to **Pressed Plum** (`tint-hover`, #5f4a66).
- **Logo Gold** (`term-gold`, #e3cb80): chalk on boards and over the photograph, never text on paper. As text or line it is used for board headings (近期活動, footer column heads, admin section heads), the countdown numeral, event day numbers, the current-page underline in the header, the board focus outline, the outlined term capsule on the hero and the 紅樓 line drawing. As a filled shape it means a button: the 申訴 button, with ink on gold and a **Pale Gold** hover (`term-gold-hover`, #ecd894). It is 6.6:1 on `board`.

### Secondary: board and chalk
- **Aubergine Board** (`board`, #4a3852): the chalkboard. Use it for board bands, sheet bars, notifications, the admin sidebar and the members plate on the branch map. The `.board` class paints it with two soft white washes (the not-quite-erased look) and a 60px grid of 1px lines at 3.5% white.
- **Night Board** (`board-deep`, #3b2c42): the footer, the solid header and the hero's fallback, and also the `html` background, so overscroll shows board.
- **Chalk** (`chalk`, #f4f1ea): writing on a board, 9.4:1 on `board`. Its softer steps are `chalk-2` (80%, secondary chalk text, 6.7:1), `chalk-3` (50%, dashed dividers and outlines of controls on a board) and `chalk-line` (55%, the solid 2px rules on a board).

### Neutral: wall, paper and ink
- **Classroom Wall** (`ground`, #f4f1ea): the page ground. It shares chalk's value, so wall and chalk are the same warm white.
- **Notice Paper** (`paper`, #fdfcf9): notices, branch cards, ruled groups, the article column and inputs. **Sunk Paper** (`paper-sunk`, #ece7df) is used for inline notices.
- **Ink** (`ink`, #261d2b) is for text. **Ink 2** (`ink-2`, #5a4e61; 6.9:1 on `ground`, 7.6:1 on `paper`) is for secondary text. **Ink 3** (`ink-3`, #8a7f90; 3.7:1) is for chevrons and decorative icons only, never for text.
- **Rule** (`rule`, 12% ink) draws ruled-row separators. **Rule Strong** (`rule-strong`, 24% ink) draws the 1px inset outlines of gray buttons, chips and selects. **Fill** and **Fill Strong** (6% and 12% ink) are for badges, skeletons and the off-state of switches.

### Tertiary: the branch magnets
- **Executive Brick** (`magnet-executive`, #c0492f): 行政部門 and its units.
- **Legislative Blue** (`magnet-legislative`, #3f6fa8): 班代大會.
- **Judicial Gold** (`magnet-judicial`, #d9a93a): 評議委員會.
- **Neutral Mauve** (`magnet-neutral`, #8d6f96): anything not filed under a unit.

### Status
`danger` #b3261e, `success` #2e7d4f and `warning` #9a5b00, each with a soft fill (`danger-soft`, `success-soft`, `warning-soft`). They are for form errors, destructive buttons and admin badges only.

### Named Rules
**The Term Swap Rule.** `--term-purple` and `--term-gold` are the 81st logo's colours, not the council's permanent palette. Every term-specific colour goes through them, so a new term changes those two values along with `logo-81.webp`, `redhouse-lines.webp` (re-keyed in the new gold) and `src/assets/emblems/executive.webp` (which carries the term number). `--tint-hover`, `--tint-soft`, `--pressed`, `--focus` and the `::selection` gold are computed from them with `color-mix()`, and app.scss points Quasar's `--q-primary`/`--q-accent`/`--q-info` at them, so those follow automatically. Still written out by hand, and to be re-chosen in the same change: `--term-gold-hover` (#ecd894), `--board` and `--board-deep`, and `$primary`/`$info`/`$accent`/`$dark` in `quasar.variables.scss`.

**The One Tint Rule.** On paper, logo purple is the only colour that means "you can act on this". Gold is chalk: as text or line it appears only on a board or over the photograph, never on paper.

**The Gold Fill Rule.** A filled gold shape always means a button (申訴). Anything else in gold, including the term label, is outlined or written in gold, never filled.

**The Magnet Code Rule.** A magnet colour names a branch and nothing else. Brick, blue and gold do not double as status, category or decoration. A notice or event takes the magnet of its issuing unit's branch, and an item with no unit takes neutral mauve.

## Typography

**Chalk / Heading Font:** LXGW WenKai TC 400 and 700, falling back to Kaiti TC, BiauKai, DFKai-SB and then serif. It is self-hosted through `@fontsource` and sliced by unicode-range, so a page downloads only the glyphs it uses. It is a hand-drawn kai: the voice of chalk and of a teacher's heading.
**Display Font:** Noto Sans TC 900, self-hosted the same way. It is used for exactly one thing, the 建中班聯會 title on the home photo.
**Body Font:** the device's own sans: -apple-system, BlinkMacSystemFont, PingFang TC, Noto Sans TC, Microsoft JhengHei, Helvetica Neue, Arial. Reading text is never downloaded.

Font sizes are written in px in source and shipped as rem: `postcss-pxtorem` (rootValue 16, `font` and `font-size` only, media queries untouched) converts them at build, so text follows the reader's browser text-size setting while layout stays in px. The sizes below are the authored px values.

### Hierarchy
- **Display** (900, `clamp(48px, 9vw, 96px)`, line-height 1, tracking 0.02em, soft text-shadow): the home hero title only.
- **Page Title** (WenKai 700, `clamp(36px, 6vw, 60px)`, 1.12, 0.04em): the chalk title on every inner page's board band; `clamp(30px, 4vw, 40px)` in the admin console.
- **Countdown** (WenKai 700, 96px regular / 60px compact, line-height 1, tabular numerals, gold): the N in 「還有 N 天」 on the home board. 還有 and 天 sit on the same baseline in 17px (19px regular) `chalk-2`. The event day numbers in the list are 38px gold chalk.
- **Title 1** (WenKai 700, `clamp(28px, 3.6vw, 36px)`, 1.2): home section heads on the wall (三權分立, 常用).
- **Title 2** (WenKai 700, 26px, 1.25): section heads directly above content (最新公告, 近期活動) and branch names.
- **Title 3** (WenKai 700, 21px, 1.3): chalk event titles (23px regular), ruled index entries, the footer name and empty-state titles.
- **Group Header** (WenKai 700, 19px, 1.3): the heading over a ruled paper group, sheet titles and the phone admin bar.
- **Stamp** (WenKai 700, 15px, tracking 0.08em): the 置頂 rubber stamp.
- **Notice Title** (sans 700, 18px, 1.45, clamped to three lines): the headline on a paper notice.
- **Body** (sans 400, 17px, 1.6): the base size, row titles and inputs. **Reading** (17px, 1.8, capped at 680px, about 40 characters a line) is for announcement bodies.
- **Subhead** (15px, 1.45), **Footnote** (13px, 1.45) and the 12px caption: meta lines, unit names on slips, captions and the photo credit.

Numbers that line up (dates, counts, terms) take `.num` (`font-variant-numeric: tabular-nums`). Headings use `text-wrap: balance` and body text uses `text-wrap: pretty`.

### Named Rules
**The Two Hands Rule.** If it is written on a board, or it is a heading, it is in the chalk hand. If you read it for longer than a line, it is in the device's sans. WenKai never sets paragraphs, and the heavy Noto Sans TC appears only once, on the photo.

## Layout

- **Container:** content is capped at 980px plus gutters (`.container`). Gutters are 20px on phones and 40px from 768px up, and both respect `safe-area-inset`. Long reading is capped at 680px.
- **Breakpoints:** compact below 768px, regular from 768px (top navigation appears and the phone menu goes), wide from 1068px (four notices in a row, the two-column complaint page). Local steps: notices go to two columns at 600px, unit lists at 560px, and the admin sidebar docks at 1000px.
- **Header:** 60px on compact and 68px on regular, fixed over the page. Pages start under it: `.page` pads the top by header + 28px (header + 48px on regular) and the board band pulls itself back up by the same amount.
- **Full-bleed bands:** boards and the closing photograph break out of the container with `margin-inline: calc(50% - 50vw)`. The site wrapper uses `overflow-x: clip` so nothing scrolls sideways.
- **Rhythm:** sections are 48px apart on compact and 80px on regular. Ruled groups sit 32px apart. Stacked grids use 28px gaps (32px on regular). Notices sit 30px apart, or 36px by 28px in a grid. Rows pad 12px by 18px.
- **Home order (fixed):** 紅樓 hero (`58vh`, 440 to 620px; `62vh` from 480px on regular), then 最新公告 as four notices on the wall, then the 近期活動 board (heading and events on the left, the date column and countdown down the right; on phones the heading comes first, then the date and countdown strip, then the events), then 三權分立 as a diagram, then 常用 as two ruled columns (本站 and 班聯會的其他系統), then the footer board.
- **Inner pages:** a board band with the chalk title, then paper content on the wall. 組織 ends on the full-width 紅樓 arcade photograph, which meets the footer board directly.

### Named Rules
**The Read and Operate Rule.** Public pages are for reading: photographs, boards, notices, the branch map, generous rhythm and a single reading column. The admin console is for operating: a fixed 264px board sidebar, a 920px paper work column, ruled groups, forms, sheets, badges and counts. There is no hero, no tilted paper and no photography in the console. The two modes share every token, so staff never feel they have left the building.

**The Bare Board Rule.** A board is painted aubergine with chalk on it and nothing else: no trim, no tray, no frame, no wood, metal or other imitation material. It ends on its own edge. The 紅樓 line drawing (`redhouse-lines.webp`) is ghosted on the 近期活動 board, the inner-page title band and the phone menu at 16 to 22% opacity with a radial mask. It sits off to one edge, partly cropped, and never centred behind the text. The footer goes without it because its logo already shows the drawing.

## Elevation & Depth

Paper lifts off the wall, and boards are part of the wall. Depth comes from paper shadows. There is no glass, no blur and no tonal surface stack.

**Shadow Vocabulary:**
- **Paper** (`--shadow-paper`, `0 1px 1px rgba(38, 29, 43, 0.06), 0 6px 16px rgba(38, 29, 43, 0.1)`): notices, ruled groups, branch cards, the article column, cover images and the members plate.
- **Paper, lifted** (`0 2px 2px rgba(38, 29, 43, 0.06), 0 14px 28px rgba(38, 29, 43, 0.16)`): a notice on hover, straightened and raised 3px.
- **Sheet** (`--shadow-sheet`, `0 16px 48px rgba(38, 29, 43, 0.28)`): dialogs, sheets, the skip link and the open admin sidebar on phones.
- **Branch dot** (`0 0 0 1px rgba(38, 29, 43, 0.2)`): a 1px hairline edge so the gold dot holds on white paper. Inline dots in the notice foot take only the hairline; the `.magnet` class keeps its small drop shadow for chips and rows. Flat, with no gloss highlight and no inset shadow.
- **Solid header** (`0 4px 18px rgba(30, 20, 36, 0.28)`): appears once the page scrolls 24px under the header.
- **Type over photographs:** white text on the hero and the transparent header carries a soft text-shadow (`0 1px 6px` to `0 2px 18px`, black at 35 to 45%). The hero adds a bottom-to-top and left-to-right aubergine shade under the title.

### Named Rules
**The Paper Lifts, Boards Don't Rule.** Shadows belong to things posted on the wall: paper and the small board-coloured members plate, which hangs like a sign. A board band never casts a shadow. Board-coloured overlays (sheets, notifications, the admin sidebar sliding in on phones) take the sheet shadow because they float above the page, not because they are boards.

## Shapes

- **Paper is square-cut:** notices and branch cards have no radius (`none`). Ruled groups, the article column and inline notices round gently (`card`, 6px). Sheets and dialogs use 8px, and on phones a sheet rounds only its top corners (10px).
- **Controls:** buttons, segmented options, selects and search fields use 6px (`control`). Chips, the outlined term capsule and the switch are pills. Badges use 4px, and the 置頂 stamp uses 3px.
- **Circles:** magnets, the logo, branch emblems, avatars and icon buttons.
- **Hand marks (irregular on purpose):** the chalk ring uses `border-radius: 50% 46% 52% 48% / 55% 50% 50% 45%` with a 2.5px border, rotated -2deg. The stamp is rotated -4deg. The header's current-page underline is a 3px gold stroke rotated -1.5deg. Home notices hang at -0.7, 0.6, -0.3 and 0.8deg in turn and straighten on hover.
- **Rules:** paper uses 1px `rule` lines between rows. A ruled column (the 常用 index, the unit lists) starts with a 2px ink rule. Boards use 2px `chalk-line` rules, and the event list uses 1.5px dashed `chalk-3`. The branch map's bracket is a 2px ink rail.

### Named Rules
**The Nothing Hangs Straight Rule.** Only things placed by hand tilt: paper notices, stamps, chalk rings and the chalk underline. Boards, controls, rows and text blocks stay square to the page.

## Components

### Buttons
Short, solid and few. Each is a 44px control with 6px corners, a 16px bold label, a 20px icon slot and 1px of travel on press (`translateY(1px)`). Disabled buttons drop to 45% opacity.
- **Filled** (`button-filled`): logo purple with white type, hovering to `tint-hover`. Use one per view, for the primary act.
- **Gray** (`button-gray`): paper with a 1px `rule-strong` inset outline. On hover the outline and label turn purple. Use it for secondary acts such as 分享.
- **Tinted** (`button-tinted`): `tint-soft` fill with a purple label.
- **Plain** (`button-plain`): a purple label only, 10px padding, with a `tint-soft` wash on hover. Use it for sheet-bar actions and text-like acts. On the sheet bar it is chalk, and the confirming (last) action is gold.
- **Destructive** (`button-destructive`): `danger-soft` fill with a `danger` label.
- **Small** (`button-small`): 34px high, 14px horizontal padding, 14px type.
- **申訴** (`button-complaint`): the only gold button. It sits in the header on every public page, 44px high with 16px padding on phones and 40px with 20px padding from 768px, with a Pale Gold hover.
- **Icon button:** a 44px circle with a 24px glyph in the tint and a `fill` wash on hover.

### Chips and segmented controls
- **Unit chips** (`chip`): 38px paper pills with a `rule-strong` outline and a 12px branch magnet before the short unit name. A pressed chip is ink with paper text. They scroll sideways with snap on phones and wrap from 768px.
- **Segmented** (`segmented-option`): separate 36px outlined options, 4px apart, with the pressed one filled purple. On a board they become chalk outlines (1.5px `chalk-3`), and the pressed one is a chalk slab with board-coloured text.
- **Pill select:** a 38px outlined select with a drawn chevron. On a board it is transparent with a chalk outline.

### Capsule, badges, counts
- **Term capsule** (`term-capsule`): a 30px pill outlined in gold (a 1.5px inset ring) with a 14px bold gold label, e.g. 第 81 屆. It is not filled, because filled gold means a button. It appears at the foot of the hero.
- **Badges** (`badge`): 22px, 4px corners, 12px bold. Variants: neutral `fill`, `tint`, `success`, `warning` and `danger`, each a soft fill under its own colour. They are for admin status only.

### Inputs and forms
A paper form is a ruled group of `form-row`s: a fixed label column (88px; 72 to 96px on admin pages) and a bare field with no box. A focused row washes `tint-soft` across its whole width, so the focus ring is never clipped by the sheet. Stacked rows (`form-row--stack`) put a 14px `ink-2` label over the field. Textareas start at 160px with 1.7 leading. Selects and dates align right in `ink-2` with a drawn chevron. Errors are 14px `danger` text under the group. The switch is a 48 by 28 pill, `fill-strong` when off and purple when on, with a white 22px knob.

### Ruled lists
- **Group and row** (`group`, `list-row`): a sheet of paper with ruled rows, at least 48px high. Separators are inset 18px, or start after a leading magnet (`.has-tile`). Each row has a title in ink, an `ink-2` sub line, an optional right-aligned value and an `ink-3` chevron that turns purple and moves 2px on hover. The hover and press fill is `pressed`. Group headings are in the chalk hand above the paper, and footers are 13px `ink-2` below it.
- **Index row** (`index-row`): the home 常用 columns. Each is a 2px ink rule over rows with a 21px chalk name, a 14px `ink-2` sub line and an arrow that turns purple and moves 3px on hover. External systems use the outward arrow.

### Navigation
- **Header:** fixed, and transparent over the photograph or board that opens every page, with a soft aubergine fade from the top. After 24px of scroll (or while the menu is open) it becomes solid `board-deep` with a soft shadow, over 0.35s. It holds the round logo (36px on compact, 42px on regular, with a 1.5px white ring), the 建中班聯會 wordmark in chalk 21 to 23px, the 公告 / 活動 / 組織 / 文件 links (16px 600, white at 86%) and the gold 申訴 button. The current page is underlined in gold chalk, and hover draws the underline halfway.
- **Phone menu:** a full-screen board that wipes down from the top (`clip-path`, 0.35s). It lists the links in 30px chalk, with the current page in gold, and adds a 班聯會的系統 list in two columns under a chalk rule, with the ghost drawing in the corner.
- **Footer** (`site-footer`): a `board-deep` board. It holds the 64px logo, the full council name in chalk, the lead line, columns for 網站, 系統 and Instagram (heads in gold chalk, links in `chalk-2` brightening to chalk, each padded 7px top and bottom for a tap target of about 36px) and a legal line with 幹部登入 under a chalk rule. It carries no ghost drawing, because the logo already shows 紅樓.
- **Admin sidebar** (`admin-sidebar`): a 264px gridded board. Links are 18px chalk with 21px `chalk-2` icons, and section heads are 13px gold. The current page is a chalk-white slab with board-coloured text, as if wiped clean and rewritten. The user block sits under a chalk rule, with a gold initial avatar. On phones it slides in from the left over a 45% aubergine scrim, behind a 52px board bar.

### Sheets, dialogs, notifications
- **Sheet** (`sheet`): QDialog content up to 560px wide and 88vh high, on the `ground` wall. Its bar is a 58px board strip with a centred chalk title, plain chalk Cancel on the left and the gold confirming action on the right. Below 600px it docks to the bottom as a sheet with only its top corners rounded.
- **Alert dialog:** a 340px paper slip with a chalk title, an `ink-2` message and a two-cell action row ruled by `rule`. The confirming cell is bold purple.
- **Toast** (`toast()` / `toastError()` in `src/utils/dialogs.ts`): a compact pill at the top, up to 440px wide, 15px semibold. Confirmations are `board-deep` with chalk text and a gold check (2.6s); errors are `danger` red with white text and an error icon (4.2s), so an error never reads as a confirmation. Soft shadow `0 6px 18px rgba(38, 29, 43, 0.22)`.

### Signature: the board band
The `.board` surface is `board` under two faint white washes and a 60px chalk grid, with chalk links and a gold focus outline. As the inner-page title (`page-title-band`) it bleeds full width up under the transparent header, carries an optional back link in `chalk-2`, the page title in chalk with a faint chalk glow, and a lead line in gold, and ends on its own edge (44px of board below the text, 60px on regular). In the admin console the same band becomes an 8px-cornered panel in the work column.

### Signature: the notice slip
A paper notice (`notice-slip`): square-cut, at least 150px tall (190px on regular), hanging at its tilt with nothing pinning it (the user rejected the magnet over the top edge). The title opens the slip in 18px bold, clamped to three lines and purple on hover, with no label above it. The foot reads 「● unit.short · date」 in 13px `ink-2` with a tabular date; the dot (`slip-dot`, 9px) is the branch colour. A **pinned** notice adds a 5px purple top edge and, at the right of the foot, a 置頂 **stamp** (`pin-stamp`): an outlined 1.5px purple box in chalk type, rotated -4deg. The branch dot is a flat disc with a 1px hairline edge and no gloss or bevel.

### Signature: the agenda board
The home 近期活動 board. The heading (gold chalk, with 全部活動 → in chalk) and the events sit on the left. Events are listed in chalk: a 56px date column (month in `chalk-2`, day in 38px gold), the title in 21 to 23px chalk (gold on hover), and a 14px magnet with unit, weekday and place, separated by dashed chalk rules. On regular screens, a 2.5px chalk rule divides off the right edge, where today's date is written vertically (`writing-mode: vertical-rl`, 30px chalk with the weekday in `chalk-2`) beside the countdown: the event name, then 「還有 N 天」 with N in 96px gold. When the event is today, the count is replaced by 今天 in a **chalk ring**. On phones the order is heading, then the date and countdown as a strip ruled off below (the event name on the left, 「還有 N 天」 on the right), then the events.

### Signature: the branch map
三權分立 as a diagram, not a card grid. A small board plate (`members-plate`) reads 全體建中學生 / 都是班聯會的會員. A 2px ink bracket drops from it to three paper branch cards (`branch-card`) whose widths encode scope at 2:1:1 (executive, legislative, judicial). Each card has a 4px top edge in its branch colour, where the bracket's drop meets it, and carries the branch's own emblem (60 to 72px circle), its name in 26px chalk, its role and gold-dotted facts, then either a ruled list of units (executive) or a single 認識… link. The bracket draws itself on first view (0.9s, the rail 0.25s later). It stays static under reduced motion and prints whole.

### Signature: the calendar leaf
On the events page each event row leads with a tear-off leaf (`calendar-leaf`): 56px of paper with 4px corners, the month on a board-coloured header strip, the day in 28px chalk and the weekday in 12px. Past events fade the leaf to 60%.

### Photographs and the ghost
- **Hero:** 紅樓 after rain, with its reflection (`src/assets/photos/redhouse-rain.webp`, 1226 by 2508, plus an 860px variant through `srcset`). It is the council's own photo by 謝元睿 (80-2 deputy speaker), cropped to the left 73% to remove a traffic cone, and credited in a 12px `ink-2` line under the hero (「雨後的紅樓 · 攝影 謝元睿」), set like the /org arcade credit. It is framed at `object-position: 50% 30%` to keep the gable, school badge and 建國中學 in view.
- **Closing photograph:** 紅樓's arcade on 組織 (`src/assets/photos/redhouse-arcade.webp`) by Yu tptw, Wikimedia Commons, CC BY-SA 4.0. It is credited in a 12px `ink-2` caption under the photo with links to the file and the licence, and the credit must stay.
- **Ghost:** the logo's 紅樓 line drawing recoloured to logo gold (`src/assets/brand/redhouse-lines.webp`). It is decorative (`alt=""`) and ignores the pointer.
- Every shipped raster carries a `.json` provenance sidecar next to it.

### Named Rules
**The Marked by Hand Rule.** State is written on, not switched on. A pinned notice gets a 5px purple top edge and a crooked, outlined 置頂 stamp. Today is circled in chalk, and the chalk ring is reserved for today. The current page is underlined in gold chalk in the header, wiped to a chalk slab in the admin sidebar, and written in gold in the phone menu.

## Do's and Don'ts

### Do:
- **Do** route every term colour through `--term-purple` (#775c7f) and `--term-gold` (#e3cb80), and when the term changes, swap them together with `logo-81.webp`, `redhouse-lines.webp`, `src/assets/emblems/executive.webp` and the derived values named in the Term Swap Rule.
- **Do** let every board end on its own edge, and ghost the 紅樓 line drawing on the 近期活動 board, the title band and the phone menu at 16 to 22% opacity, off to one edge.
- **Do** post announcements as square-cut paper notices with a small dot in their branch's colour beside the unit name: executive #c0492f, legislative #3f6fa8, judicial #d9a93a, neutral #8d6f96. Put the unit and date in the foot as 「unit.short · date」.
- **Do** mark state by hand: a 5px purple top edge and an outlined 置頂 stamp rotated -4deg for pinned notices, a chalk ring for today only, and a gold chalk underline for the current page.
- **Do** write board text and headings in LXGW WenKai TC and keep reading text on the system sans at 17px (1.6 leading, or 1.8 in the reading column). Author font sizes in px and let `postcss-pxtorem` ship them as rem.
- **Do** open every inner page with the board band and its chalk title, and keep the home order: 紅樓 hero, notices, agenda board, branch map, 常用, footer board.
- **Do** keep logo purple as the only interactive colour on paper. Use gold as text only on a board or the photograph, and fill with gold only for a button.
- **Do** credit the arcade photograph (Yu tptw, Wikimedia Commons, CC BY-SA 4.0) under the image, and ship every raster with its `.json` provenance sidecar.
- **Do** keep the admin console in the same world, with a board sidebar and paper work surface. It stays in Operate mode: dense ruled groups, forms in sheets, no hero.
- **Do** respect `prefers-reduced-motion` (all motion collapses to 0.01ms and the branch map stays static) and `prefers-contrast: more` (ink-2 becomes #3c3242, rules 40%, tint #5f4a66).

### Don't:
- **Don't** bring back the iOS-Settings look: coloured rounded-square icon tiles in front of rows, grey grouped-list backgrounds with white inset cells, or SF-style large titles on an empty grey page. Ruled paper groups on the warm wall are the replacement.
- **Don't** add a dark theme or follow `prefers-color-scheme: dark`. The site is light only. Dark surfaces exist only as boards inside the light page.
- **Don't** build a government-portal front: a banner carousel over a uniform grid of rounded image cards. Notices are tilted paper with branch-coloured dots, and the branches are a diagram.
- **Don't** use a council group photo or photos of people. The owner said "do not use our photo". 紅樓 is the photographic subject.
- **Don't** use magnet colours for status, alerts, categories or decoration. They name branches only.
- **Don't** name a class `row`, `col` or another Quasar utility name: Quasar uses `.row` inside its own components (buttons, dialogs, notifications), and a site style on it leaks into all of them. The ruled list row is `list-row` for this reason.
- **Don't** give magnets a gloss highlight, bevel or inset shadow, and don't trim a board with a chalk tray, frame or imitation wood or metal.
- **Don't** fill the term label or any other non-button in gold, and don't put a unit label above a notice's title.
- **Don't** set gold text on paper (it fails contrast), and don't add a second interactive hue beside logo purple.
- **Don't** use the chalk ring for anything but today.
- **Don't** set paragraphs in WenKai, or use Noto Sans TC 900 anywhere but the home title.
- **Don't** tilt boards, controls, rows or text blocks. Only hand-placed things (notices, stamps, chalk marks) hang crooked.
- **Don't** give a board band a drop shadow or round its corners in the page flow. The admin title panel's 8px corners are the console's one exception.
- **Don't** hard-code the 81st term's purple or gold in new styles. Reach for the tokens, so the next term can swap them.
