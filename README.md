# 建中班聯會官方網站

The official website of the Taipei Municipal Chien Kuo High School Student Council (臺北市立建國高級中學班聯會), replacing the Google Sites page at [cksc.tw](https://cksc.tw).

Built with Quasar v2, Vue 3, TypeScript and SCSS on Firebase (Auth and Firestore), and deployed to GitHub Pages.

## What it does

Public pages, in Traditional Chinese:

- **首頁**: the current term, the latest announcements, the three branches (三權分立) with each branch's emblem and every unit, upcoming events and the council's other systems.
- **公告** (`/news`): announcements, filterable by unit, with pinned items first.
- **活動** (`/events`): upcoming and past events grouped by month.
- **組織** (`/org`, `/org/:unit`): the executive's seven departments, the chair, the secretary and the election committee, plus 班代大會 and 評議委員會, with duties quoted from the council's laws on [law.cksc.tw](https://law.cksc.tw).
- **幹部名單** (`/officers`): officers for each term. ED001 Article 9 requires this to be public.
- **會史** (`/history`): the council's history, one PDF (`public/cksc-history.pdf`) with its table of contents. For a new edition, replace the file and update `src/data/history.ts`.
- **預決算** (`/finance`): budgets and accounts (ED001 Articles 8–10).
- **刊物** (`/publications`): council publications.
- **申訴窗口** (`/complaint`): any student can file a complaint, anonymously or by name, without a Google account. They can come back on the same device to read the council's reply.

The staff console is at `/admin`. Staff sign in with Google. Accounts are invitation-only.

| Role | 名稱 | Can |
| --- | --- | --- |
| `admin` | 管理員 | Edit all content: announcements, events, budgets, publications, officers; answer complaints |
| `super_admin` | 超級管理員 | Everything an admin can, plus invite, change and remove admins and super admins, delete complaints, and edit site settings (current term, IG handles, contact e-mail) |
| `developer` | 開發者 | Everything; the only role that can invite or manage developers. A super admin cannot demote or remove a developer |

Nobody can change their own role or delete their own account. [firestore.rules](firestore.rules) enforces all of this, and [tests/firestore.rules.test.mjs](tests/firestore.rules.test.mjs) tests it.

## Local development

You need Node.js 22 or 24.

```sh
npm ci
npm run dev
```

`npm run dev` talks to the real `cksc-main` Firebase project, so anything you change in `/admin` changes the live site.

### Against local emulators (recommended)

You need Java 21 or later and the Firebase CLI (`npm install --global firebase-tools@15`; version 16 needs Java 25).

```sh
firebase emulators:start --project cksc-main   # terminal 1
node scripts/seed-emulator.ts                  # terminal 2: sample content, invites, complaints
USE_EMULATORS=1 npm run dev                    # terminal 2
```

The seed creates invites for `dev@example.com` (developer) and `admin@example.com` (admin). In emulator mode, sign in from the browser console with no Google popup:

```js
await __ckscDev.signIn('dev@example.com')
```

Then open `/admin`.

### Checks

```sh
npm run typecheck
npm run test:rules   # security rules, in the Firestore emulator (needs Java)
npm run test:sitemap   # sitemap pages and output
npm run test:prerender # page titles, canonical links and pre-rendered HTML
npm run build          # writes dist/spa, with 404.html, sitemap.xml, robots.txt and a pre-rendered file per public page
```

The GitHub Actions workflow runs all five on every pull request and push to `main`.

## One-time Firebase setup (`cksc-main`)

1. **Authentication → Sign-in method**: enable **Google**, which staff use, and **Anonymous**, which the complaint form uses.
2. **Authentication → Settings → Authorized domains**: add `www.cksc.tw` and `ckstudentcouncil.github.io`.
3. **Firestore**: the `(default)` database in `asia-east1` (Taiwan), as set in `firebase.json`.
4. Deploy the rules and indexes:

   ```sh
   npm run deploy:rules
   ```

5. **The first developer.** In the Firebase console, open Firestore and create a document in the `pendingUsers` collection:
   - Document ID: the Google account's e-mail address, in lower case.
   - Fields: `email` (string, the same address) and `role` (string, `developer`). `name` (string) is optional.

   Then sign in at `/admin`. The invite turns into an account and is deleted. Everyone after that is invited from **帳號** in the console.
6. **Optional: uploads.** The upload buttons next to image and PDF fields need Cloud Storage, which needs the Blaze plan. Without it, paste links instead (Google Drive, Instagram, etc.). To turn uploads on, enable Storage, then run `npm run deploy:storage`.

### Before launch

The first developer can load labelled sample content from **網站設定 → 開發者工具** to preview the pages. Every sample title starts with 【範例】. Remove all of it with **刪除所有範例內容** in the same place before the site goes public.

## Deploying (GitHub Pages)

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and deploys every push to `main`, and once a day so `sitemap.xml` follows content edited in the staff console. The sitemap lists the public pages, one per unit, with `lastmod` from the published content in Firestore (`scripts/generate-sitemap.ts`). Add a new public page to `STATIC_PATHS` in `scripts/sitemap.ts`; the sitemap test fails until you do.

The build also pre-renders every page in the sitemap (`scripts/prerender.ts`): it opens each one in headless Chrome, waits for its Firestore reads, and saves the result as `events.html`, `org/it.html` and so on, with the page's own title, description and canonical link on www.cksc.tw (from the route's `meta` and `src/data/seo.ts`). GitHub Pages serves `/events` from `events.html` with status 200, so search engines read each page's text without running JavaScript; the app then starts on top of that HTML and reads fresh data. Staff pages and unknown addresses still get the `404.html` app shell. A page whose data fails to load stays on the shell; pull requests fail in that case, deploys carry on. Locally the step needs Chrome (`CHROME_PATH` if it isn't found) and is skipped with a warning without it; `PRERENDER=0` skips it.

1. **Settings → Pages → Source**: GitHub Actions.
2. **Settings → Pages → Custom domain**: `www.cksc.tw`, then enable **Enforce HTTPS** once the certificate is issued.
3. **DNS for cksc.tw** (Cloudflare): replace the apex records that point at Google Sites with GitHub Pages' addresses, set to **DNS only** (grey cloud) so GitHub can issue the certificate:
   - `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`.

   Only the apex changes. Subdomains such as `law.`, `parliament.` and `club.` keep working.

The build reads the base path from GitHub Pages, so the same workflow works at `www.cksc.tw/` or at `ckstudentcouncil.github.io/Main/`.

## Where things are

| Path | What |
| --- | --- |
| `src/data/org.ts` | Units, branches, duties, external systems, default settings. Edit this when the council's laws change |
| `src/pages/`, `src/pages/admin/` | Public pages and the staff console |
| `src/services/` | Auth (roles, invites) and Firestore access |
| `src/css/app.scss` | Design tokens (light, dark, increased contrast) and shared components |
| `src/assets/emblems/` | The three branches' emblems. The executive one carries the term number (81st), so replace it when a new term has its own |
| `firestore.rules`, `storage.rules`, `firestore.indexes.json` | Security rules and indexes |
| `PRODUCT.md`, `DESIGN.md` | Who the site is for, and the design system |
