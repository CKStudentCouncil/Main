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

<!-- impeccable:design-map -->
Name: 建中班聯會 cksc.tw
Colors: primary: term-purple #775c7f; secondary: board #4a3852; tertiary: magnet-executive #c0492f; neutral: ground #f4f1ea; status: danger #b3261e; primary: tint-hover #5f4a66 (+27 more in the sidecar)
Fonts: Noto Sans TC (display); LXGW WenKai TC (page-title, countdown, title1, title2, title3, group-header, stamp); -apple-system (notice-title, body, reading, subhead, footnote)
Type sizes: display 96px, page-title 60px, countdown 96px, title1 36px, title2 26px, title3 21px, group-header 19px, stamp 15px, notice-title 18px, body 17px, reading 17px, subhead 15px, footnote 13px
Spacing: gutter 20px, gutter-regular 40px, row-y 12px, row-x 18px, stack 28px, group 32px, section 48px, section-regular 80px, header 60px, header-regular 68px, board-grid 60px
Radius: none 0px, stamp 3px, badge 4px, card 6px, control 6px, sheet 8px, pill 999px, full 50%
North Star: "The Classroom Front Board"
Rules:
- The Term Swap Rule. `--term-purple` and `--term-gold` are the 81st logo's colours, not the council's permanent palette.
- (+9 more)
Elevation:
- Paper: --shadow-paper
- (+5 more)
Don't:
- Don't bring back the iOS-Settings look: coloured rounded-square icon tiles in front of rows, grey grouped-list backgrounds with white inset cells, or SF-style large titles on an empty grey page.
- Don't add a dark theme or follow `prefers-color-scheme: dark`.
- Don't build a government-portal front: a banner carousel over a uniform grid of rounded image cards.
- Don't use a council group photo or photos of people.
- Don't use magnet colours for status, alerts, categories or decoration.
- Don't give magnets a gloss highlight, bevel or inset shadow, and don't trim a board with a chalk tray, frame or imitation wood or metal.
- Don't fill the term label or any other non-button in gold, and don't put a unit label above a notice's title.
- Don't set gold text on paper (it fails contrast), and don't add a second interactive hue beside logo purple.
- Don't use the chalk ring for anything but today.
- Don't set paragraphs in WenKai, or use Noto Sans TC 900 anywhere but the home title.
- Don't tilt boards, controls, rows or text blocks.
- (+2 more)
Components (17): Buttons, Capsule, badges, counts, Inputs and forms, Ruled lists, Navigation, Sheets, dialogs, notifications, Named Rules, Filled Button, Gray Button, 申訴 Button, Unit Chips, Paper Form, Notice Slip (pinned), Board Band, Ruled Index Column, Admin Sidebar, Term Capsule
Map: src/assets/brand/logo-81.webp
Map: src/assets/emblems/executive.webp
Map: src/assets/photos/redhouse-rain.webp
Map: src/assets/photos/redhouse-arcade.webp
Map: src/assets/brand/redhouse-lines.webp
Full: .impeccable/design-full.md (read a section when you need its detail)
