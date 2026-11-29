# Softgenie website + admin portal

Fast static website (pre-built pages) + live data from Supabase + admin portal at `/admin`.

## Folders
| Path | What |
|---|---|
| `assets/` | CSS, JS, fonts, logo images (source) |
| `assets/js/config.js` | Supabase project URL + **public** anon key (safe in the browser) |
| `assets/js/render.js` | HTML builders shared by the browser and the build |
| `assets/js/site.js` | Website script: live data, forms, tracking, blog search |
| `admin/` | Admin portal (index.html, admin.js, admin.css) |
| `supabase/` | `schema.sql` (tables, security, functions) · `seed.sql` (starting content) · `grants.sql` · `patch-01-views.sql` — all already applied |
| `build.mjs` | Builds the deployable site into `public/` |
| `dev-server.mjs` | Local preview of `public/` on http://localhost:5190 |
| `public/` | **Upload this folder** to the host (Hostinger `public_html`) |
| `media-inbox/` | Pictures waiting to be used (originals kept here) |

## Commands
```
node build.mjs        # rebuild public/ from the database
node dev-server.mjs   # preview at http://localhost:5190  (admin: /admin)
```

## Live site + code
- Live: **https://softgenie.vercel.app** (Vercel project `softgenie`, account indra9346). Admin: `/admin`.
- Code: **github.com/softgenieinfo/mycodebase** (branch `main`).
- Deploy after changes: `node build.mjs`, then in `public/`: `npx vercel@latest deploy --prod --yes`.

## Admin features (quick guide)
- **Quick edit** (every website list): edit cells in place; each saves on its own, with Undo.
- **Leads**: change status, deal value and follow-up date right in the list; pipeline board.
- **Offers & ads**: picture, video or banner ads as home cards, a wide banner, a pop-up (once per visit) or a strip on every page; start/end dates with a countdown; clicks counted.
- **Pictures & videos**: any picture field takes uploads (auto WebP); banner/cover fields also take MP4/WebM videos up to 50 MB, which play muted, looping and only while on screen.
- **Settings → Banners & pictures**: home banner, services/blog page banners, social share picture.
- `tools/mobile-audit.html`: copy into `public/` and open `/mobile-audit.html?pages=/,/blog` to check pages at 375 px.

## How live updates work
- Every change made in the admin shows on the website immediately (pages refresh their data from Supabase on load).
- Re-run `node build.mjs` and re-upload `public/` now and then (e.g. after new blog posts) so Google sees the newest text in the page source and the sitemap lists new pages.
- New services, posts and pages added after a build still open on the live site (the `.htaccess` sends them to a shell page that loads the content).

## Security
- Visitors can only read visible content and can only *send* leads, subscriptions and page views (through checked database functions).
- Leads, subscribers, analytics, team and activity log are readable only by signed-in team members on the `admins` list.
- Roles: **owner** (everything + team), **admin** (everything except team), **editor** (blog + website content only).
- Never put the `service_role` key in any file here.

## First admin
1. Add the owner's email to the `admins` table with role `owner` (SQL: `insert into admins(email,name,role) values ('you@example.com','Your Name','owner');`).
2. Open `/admin`, choose **Create account**, set a password, confirm the email, sign in.
3. In Supabase → Authentication → URL Configuration set Site URL to `https://softgenie.in` and add `https://softgenie.in/admin/` and `http://localhost:5190/admin/` as redirect URLs (so confirmation / reset emails open the admin).
