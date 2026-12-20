# NextStep Learning — QA Report
Date: 2026-12-20 · Live: https://nextstep-learning-7xz.pages.dev (HTTP 200, 19,594 B, identical to local index.html) · Method: live fetch + static code audit (no signed-in browser session, so auth/content flows audited from code + schema knowledge)

## Critical / High
1. **Banner never updates (broken query)** — `init()` queries `notices` ordered by `subject,type,title`; notices table has only title/body, so query errors and banner stays default. Fix: `.order('created_at',{ascending:false}).limit(1)` and check error.
2. **"Move to next class" still visible** — only `#myclass` text hidden; the My Class card + `promote()` button still show (user explicitly said hide). Fix: hide whole card or move promotion to Profile with confirmation.
3. **Signed-out page is not login-only** — download banner, header/logo, and bottom nav render before sign-in (user requirement: only login). Fix: wrap in `#app`/toggle with auth state; hide nav until signed in.
4. **Teacher / no-class users stuck** — class tiles hidden and content auto-loads only if `profile.class` set; teacher (no class) sees "Select your class above" with nothing to select. Fix: teacher gets class selector; students without class get profile prompt + content loads after save.
5. **Content links: 0 direct PDFs, 22 dead links** — seed-content.sql: 161 URLs, **0 ending .pdf** (all landing pages, against user requirement), **22 http://** URLs which `safeUrl()` (https-only) renders as plain non-clickable text, 12 duplicate URLs. Fix: replace with direct https .pdf links, dedupe, add link-checker script before insert.
6. **saveProfile doesn't refresh state** — after saving, `profile` variable stale, content not loaded, form hides but app still class-less until reload; no validation (class 0/99/empty, blank name/school accepted). Fix: validate 6–12 + non-empty, update `profile`, call `loadClass()`.

## Medium
7. **installApp overwritten** — defined twice; second definition discards `beforeinstallprompt` handler, so one-tap install never fires, always alert. Fix: keep one definition using deferred prompt.
8. **Bottom nav broken states** — visible signed-out; Profile scrolls to hidden `#profileForm` (no-op for completed profiles); light cream bar clashes with dark theme; spans not buttons (no keyboard/aria). Fix: show only in app, real `<button>`s, dark styling, Profile opens profile card always.
9. **Auth UX gaps** — no resend cooldown/disable (double-tap → Supabase rate-limit error shown raw), code field lacks `inputmode="numeric" autocomplete="one-time-code"`, no 6-digit validation, raw Supabase error strings shown to students. Fix: disable+60s timer, friendly messages.
10. **Silent failures everywhere** — `init()` ignores profile select/insert errors; `loadClass()` ignores error and reports "No content yet" on network/RLS failure; no loading states. Fix: check `error`, show retry.
11. **No auth state listener** — no `onAuthStateChange`; magic-link return, session expiry, or sign-in in another tab won't update UI without reload.
12. **Publish form unvalidated** — empty subject/title or blank class (`NaN`) inserts junk rows. Fix: require all fields, class 6–12.
13. **MCQ** — same 5 questions for Classes 6–12, answers readable in page source, no explanations, rendered in DOM before auth (hidden only by parent). Fix: per-class question bank from DB, explanations after check.

## Low / Polish
14. **CSS debt** — 11 `<style>` blocks, 44 `!important`, three theme generations stacked (green → cream → dark); yellow `#ffe082` banner and cream nav survive on dark theme; desktop capped at 560px (wasted space, user wants desktop+mobile). Fix: single stylesheet with tokens per UI-REDESIGN.md, responsive breakpoints.
15. **Accessibility** — no `<label>`s (placeholder-only), logo `alt` missing, accordion `<summary>` ok but links don't indicate PDF/external, tap targets on nav spans small.
16. **PWA** — service worker is empty fetch handler (no offline cache); manifest colors still cream/violet vs dark UI; install button + banner duplicate.
17. **Supply chain** — Supabase JS from CDN pinned only to `@2` (floating), no SRI; Google Fonts render-blocking.
18. **Seed SQL not idempotent** — re-running inserts 159 duplicates (no unique constraint/conflict handling); apostrophe bug already hit once. Fix: unique index on (class,url) + `on conflict do nothing`.

## Verified OK
Live = local file; manifest/sw/icons/config all 200; HTTPS + nosniff via Cloudflare; content escaping (`esc`) and https-only `safeUrl` present; accordion grouping by subject works in code; sign-out reloads cleanly.

## Recommended fix order
1) notices query, hide My-Class card + signed-out chrome, teacher class selector (one release).
2) Direct-PDF link replacement + dedupe + https fix in DB.
3) Profile/auth validation + error handling.
4) Single-stylesheet dark responsive rebuild per UI-REDESIGN.md.
