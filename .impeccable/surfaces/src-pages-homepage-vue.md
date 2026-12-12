---
version: 1
slug: "src-pages-homepage-vue"
primary_target: "src/pages/HomePage.vue"
related_targets: ["src/pages/admin"]
---

# Surface brief: cksc.tw public site (home first) + admin console

Scope: replacement world for the whole site. Public pages (home, 公告, 活動, 組織/單位, 幹部名單, 文件, 申訴窗口) in Read mode; admin console in Operate mode, same world.
Audience: 建中 students on phones (primary), reps/teachers/other councils, council staff.
Job: home answers "what did the council just announce" and "what is the council" first; next event date is visible without scrolling far.
Proof: charter CO001 and ED001 text; no real announcements/officers supplied, seed content labelled sample.
Constraints: Quasar + TS + SCSS; Firebase cksc-main; GitHub Pages; zh-TW UI. Brand: the 81st term logo (purple #775C7F, gold #E3CB80 line drawing of 紅樓) is the site's identity this term and changes next term. User rejected the previous Apple-Settings look (iPhone-Settings feel, dark and empty, no 建中 identity, cramped and generic). User: "do not use our photo" (no council group photo); 紅樓 building photo is fine.

## Direction contract

THESIS: The front door reads like the front of a 建中 classroom: a 紅樓 photo under a transparent bar, paper notices posted on the warm wall below it, then a purple chalkboard in the 81st logo's colours whose right-hand date column counts down to the next event (「還有 N 天」), the way every class counts down to 學測. Refuses the government-portal banner-and-card-grid default and the iOS-Settings tiles it replaces.

OWN-WORLD: Light site: warm #F4F1EA ground and #FDFCF9 paper, ink #261D2B, logo purple #775C7F as the one interactive tint. Board bands in deep aubergine #4A3852 with a faint painted 60px grid, chalk white #F4F1EA and logo gold #E3CB80; LXGW WenKai TC is the chalk and display voice, system sans reads. Paper notices #FBF9F4, nothing pinning them up, each with a small dot in its branch colour (executive brick #C0492F, legislative blue #3F6FA8, judicial gold #D9A93A); branch cards carry the colour as a top edge; the logo's gold 紅樓 line drawing ghosted on the home board, the page-title bands and the phone menu (not the footer, which already shows the logo); boards end on their own edge, with no trim or faked materials. State is marked by hand: a pinned notice gets a purple top edge and a crooked 置頂 stamp; today is chalk-circled. Light only.

STORY: A student lands on 紅樓, reads the title and term, and the four latest notices sit right below on the warm wall. Next the 近期活動 board: upcoming events on the left, today's date down the right edge with the days to the next event. Then 三權分立 as a diagram (all students → three branches, with emblems), and 常用 as two ruled columns (this site / the council's other systems); the footer is a board. Inner pages open with a short board band carrying the page title in chalk; 組織 ends on the 紅樓 arcade photo (Commons, credited). Staff work in the same language: the admin sidebar is a board.

FIRST VIEWPORT: Desktop 1440x900: full-bleed 紅樓 photo ~560px with the transparent bar over it (logo, wordmark, nav, gold 申訴), Noto Sans TC 900 title 96px, lead, gold term chip and 認識班聯會 → at its foot; below on the warm ground: 最新公告 in chalk type, four paper notices in a row (pinned one stamped), 全部公告 →. Phone 390x844: bar over a ~490px photo carrying the title; the first notice slip starts at the fold.

FORM: seed: none (pinned) "I would like the mix of the three" → "mix of the two" (Board on top + Photo first) → "top bar should be transparent, do not use our photo" → "I like the bottom of the first one and the top of the second, can u mix them?" (bottom of Board on top, top of Photo first) → "also use photo of the redbuilding" → "I don't like the pin" (magnets over the notices and branch cards removed) (roll before the user's steer: seed:c2a76d02d57d335c)

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions
- English version undecided.
- 紅樓 hero photo comes from the user's Desktop (80-2 Speaker/449024.jpg); photographer 謝元睿 (80-2 deputy speaker), credited under the hero.
- 組織 arcade photo: Yu tptw / Wikimedia Commons, CC BY-SA 4.0, credited under the photo.
