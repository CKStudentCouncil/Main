# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Quasar v2 (Quasar CLI, @quasar/app-vite) + Vue 3 + TypeScript + SCSS, as the user asked. Firebase project `cksc-main` (Google sign-in + Firestore; Storage optional). Hosted on GitHub Pages at www.cksc.tw (SPA with a 404.html fallback; public pages are pre-rendered to HTML at build time), deployed by GitHub Actions. No Cloud Functions: everything is enforced in `firestore.rules`.

## Users

- **Students of 建國中學 (members of the council by charter Art. 2)**, mostly on phones between classes or at night, checking what the council announced, when the next event is, who holds which office, and where to find a budget, publication or subsystem.
- **Class representatives, teachers, parents and other schools' councils** looking up the council's structure, officers and public documents.
- **Council staff** (股長、執行、秘書) signing in to publish announcements, events, rosters and documents, and to read complaints.

## Product Purpose

The official website of 臺北市立建國高級中學班聯會 (Taipei Municipal Chien Kuo High School Student Council), replacing the Google Sites page at cksc.tw. It is the council's front door: current announcements and events, the three branches and their officers, public documents, a complaint channel, and links to the council's other systems. Success means a student finds the latest announcement, an upcoming date, an officer or a budget within seconds on a phone, and staff can publish without asking the 資訊股.

## Positioning

It is the council's legally designated publication channel. ED001 (行政部門組織法) Art. 8 lists 「刊載於本校官網」 as a method of mandatory disclosure, Art. 9 requires the chair to post the officer roster online within one day of appointment, and Art. 10 requires the organisation, budgets and accounts and meeting records to be public. The site must make those obligations easy to meet and easy to verify.

## Operating Context

- Terms (屆期) run per semester: 「81-1」 is the 81st term, first period (Aug–Jan); 「81-2」 is Feb–Jul. 屆次 = school-year start year − 1945. Current term: 81-1. Chair and vice chair serve one semester (charter Art. 18).
- Neighbouring systems, linked from the site, not replaced by it: 法規公文系統 law.cksc.tw (authoritative source for laws and official documents), 議事系統 parliament.cksc.tw, 社團資料庫 club.cksc.tw, 建北特約商店 cktfgpromo.cksc.tw, 校慶紀念品 souvenir.cksc.tw, 評議委員會 site ckjudiciarycommitee.wordpress.com, the dance ticketing system, and CK APP.
- Main public channel today is Instagram: 建中班聯 @cksc.81th, 班代大會 unset by default (the current Google Site links both @cksc.assembly and @cksc.rep; a super admin sets the confirmed one in 網站設定), 評議委員會 @cksc_jc, 選舉委員會 @cksc.ec.

## Capabilities and Constraints

- Public: announcements (categories, pinning, cover image), events calendar, organisation (three branches, seven 股 + 行政秘書 + 選舉委員會) with per-term officer rosters, document archive (預算與決算, 刊物, 會議紀錄 as file links), 大事記 timeline, complaint form (申訴窗口) whose submissions only staff can read, links to subsystems.
- Staff roles, a ladder like the Tickets system: **admin** edits all content and reads complaints; **super admin** also invites/removes admins and super admins and edits site settings; **developer** can do everything, is the only role that can grant developer, and cannot be demoted or deleted by a super admin. Nobody changes their own role or deletes themselves. Staff are invited by e-mail and activate their account on first Google sign-in.
- UI text in Traditional Chinese (Taiwan); code comments in English.
- Undecided: English version; whether Firebase Storage (Blaze plan) is enabled for uploads (URL fields work without it).

## Brand Commitments

- Official name: 臺北市立建國高級中學班聯會; short forms 建中班聯會 / 建中班聯. No official English name appears on the current site.
- 7 股 names per ED001 Art. 3: 學生權益及權利股、活動股、總務股、服務股、文宣股、公共關係股、資訊股; plus 行政秘書 and 選舉委員會 (an independent body at 股 level).
- The site is built around the 81st-term logo (src/assets/brand/logo-81.webp: purple #775C7F, gold #E3CB80 line drawing of 紅樓). The logo changes every term; swap the file and the --term-purple / --term-gold tokens.

## Evidence on Hand

- Charter (CO001) and executive organisation law (ED001) text on law.cksc.tw: branch roles and 股 duties are quoted from there.
- Current site's 大事記 (1961 origin from 班長會議, 1972 《建中人》創刊, 1987 first high-school dance and hair-code lift, 2014 charter referendum, 2016 morning assembly cut to weekly, 2023 national mock election) — to be verified against the original wording before launch.
- No real announcements, events, officer names or documents were supplied: seed data in the repo is labelled sample and must be replaced by staff.

## Product Principles

1. Disclosure first: anything the law says must be public is one tap from the home page.
2. Current term up front, history kept: rosters and documents are filed by 屆期, never overwritten.
3. Staff self-serve: a 股長 can publish without a developer, and cannot break the site or lock out a developer.
4. Point to the source: laws and official documents link to law.cksc.tw instead of being copied.

## Accessibility & Inclusion

Phone-first, works at 360 px wide (the old site asked visitors to use a desktop). WCAG AA contrast, keyboard reachable, respects reduced motion.
