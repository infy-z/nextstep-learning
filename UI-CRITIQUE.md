# NextStep Learning — UI Critique (dark typographic build, v0.2.2)

Date: 2026-12-20 · Reviewed: `index.html` (19.6 KB, 6 stacked `<style>` blocks, 13 `!important`) vs `UI-REDESIGN.md` spec
Verdict: direction is right (dark indigo/violet, Fraunces display + Inter, accordion content), but it is **patches on patches**, not the spec. Root cause of almost every visual bug Md reported: six competing style layers (green/blue original → cream → Ionic-ish → auth → header → dark → typographic), each overriding the last with `!important`. Any new rule fights old ones unpredictably. Fix = one token stylesheet, delete the rest, keep JS untouched.

## What's wrong now (evidence in code)

### Global / shell
1. **No desktop layout.** `body{max-width:560px}` — on desktop it's a phone column floating in dark void; no sidebar (spec §5: ≥1024 sidebar 260px + content 1080px). Bottom nav shows on desktop too.
2. **Bottom nav is light-theme leftover:** inline `background:#fffaf0;color:#2b1a8f` — cream bar on dark UI, text-only spans, no icons, no active state, no safe-area inset, 12px padding = ~44px targets (spec ≥48px). Profile tab scrolls to `#profileForm` which is `display:none` for completed profiles → dead tap (Md's "not clickable" complaint, partially still true).
3. **Header oversized:** 150px logo + H1 + tagline + download banner above it = first screen is branding, not login/content. Logo is base64 JPEG with cream background — on dark it reads as a pasted sticker; needs cream rounded tile treatment per spec or transparent PNG/SVG.
4. **Download banner always on, not dismissible, above login** — violates "only login page" cleanliness; install button duplicated (banner + `#installBtn` + alert fallback overwrites `installApp`, killing the real `beforeinstallprompt` path — second definition replaces first).
5. **Banner (notice) is yellow `#ffe082`** inside dark card — light-theme remnant, worst contrast offender visually.
6. **Typography half-applied:** Fraunces only on h1/h2; h3/card titles still Inter default sizes, no scale (spec §4), no eyebrow labels, hero 42px but `.hero` element doesn't exist in DOM — dead CSS. Fraunces italic accent (the Hashtack editorial trick Md asked for) unused.
7. **Animation:** every card same fadeUp on load incl. below-fold; hover lift on touch cards; no `prefers-reduced-motion`; no stagger. Feels generic, not "core aesthetic".

### Login
8. Not the reference split panel: single dark card, no visual panel, no logo/headline inside, both code fields + both buttons visible at once (confusing two-step), placeholder-only labels (a11y fail), no inputmode/autocomplete on code, no resend timer, error = plain `<p>`, header+banner+nav all visible signed-out (Md: "only login page and nothing else" — still violated: nav + banner + header show).

### Dashboard
9. Order is wrong vs spec §6.3: profile form → banner+sign-out card → My Class → Content → Teacher → MCQ. Sign out is a full-width gradient primary button (looks like main CTA); "move to next class" card still renders (only the `<p>` hidden — Md explicitly said don't show it; button still there). No greeting/stats/continue card. `who` shows raw email.
10. Teacher dashboard = stack of placeholder inputs, no labels, number inputs for class (should be select), no published list/delete.

### Accordion content
11. Works, but: inline styles in JS template (unthemeable), native `<details>` marker inconsistent, no chevron animation, no type chips/search (spec §6.5), links are plain text rows ~30px tall (tap target fail), type shown as raw `extra_notes`, no PDF icon/direct-PDF affordance, all subjects closed = student must hunt; first subject should auto-open. 223 items in one class accordion will be a long scroll — needs search + type filter chips.

### MCQ
12. All 5 questions at once, `<br>` layout, labels ~40px, radio default styling, no selected state, no correct/wrong colouring, score = plain text. Spec: one-at-a-time, letter slabs, feedback states.

## Concrete fixes (one stylesheet, in order)

### P0 — kill the patch stack
Replace all 6 `<style>` blocks + inline styles with one token sheet from UI-REDESIGN §3 + components below. Keep every id/onclick. This alone fixes nav colour, banner yellow, tile widths, radio alignment permanently.

### P1 — shell responsive
```css
:root{--bg:#0d0a1f;--surface:#1b1638;--surface2:#262040;--border:#342a63;--text:#f7ecd7;--text2:#cfc4e8;--violet:#7b4dff;--violet2:#b79cff;--r:20px}
body{background:var(--bg);color:var(--text);font:400 15px/1.55 Inter,system-ui,sans-serif;margin:0;padding:16px 16px 96px}
.wrap{max-width:560px;margin:auto}
@media(min-width:1024px){body{padding:32px 32px 32px 292px}.wrap{max-width:1080px}
 nav{top:0;bottom:0;right:auto;width:260px;flex-direction:column;justify-content:flex-start;gap:8px;padding:24px}}
nav{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;background:rgba(20,16,43,.92);backdrop-filter:blur(12px);border-top:1px solid var(--border);padding:10px 8px calc(10px + env(safe-area-inset-bottom));z-index:20}
nav span{min-height:48px;display:flex;align-items:center;padding:0 14px;border-radius:999px;color:var(--text2);cursor:pointer}
nav span:active,nav span.on{background:var(--surface2);color:var(--text)}
```
Hide nav + download banner + big header when signed out (`body.signed-out nav{display:none}` toggled in init) → truly login-only. Download banner: dismissible, remember in localStorage, hide if `display-mode:standalone`.

### P1 — login split (reference design)
```css
#auth{display:grid;grid-template-columns:1fr;max-width:960px;margin:6vh auto;padding:0;overflow:hidden;border-radius:24px;background:var(--surface);border:1px solid var(--border)}
@media(min-width:820px){#auth{grid-template-columns:55fr 45fr}}
.auth-visual{background:linear-gradient(160deg,#7b4dff,#17122b);padding:40px}
.auth-visual h2{font:italic 500 44px/1.05 Fraunces,serif} /* italic accent word in cream */
.auth-form{padding:36px}
input,select{width:100%;min-height:52px;background:var(--surface2);border:1px solid #3a3260;border-radius:12px;color:#fff;padding:12px 14px;font-size:16px}
input:focus{outline:2px solid var(--violet);outline-offset:1px}
#code{letter-spacing:.45em;text-align:center;font-size:22px}
```
Two-step: hide code row until code sent (JS toggle), add labels, `inputmode="numeric" autocomplete="one-time-code"`, resend countdown, error in danger colour under field.

### P2 — dashboard order + hierarchy
Greeting card (Fraunces "Namaste, *Name*", class chip) → notice (violet-tinted, not yellow) → Content accordion → MCQ → profile/sign-out at bottom as ghost/danger-outline, never primary. Delete My Class card entirely (promote lives in Profile). Teacher panel below content, labelled fields, class `<select>`.

### P2 — accordion rows
```css
details{background:var(--surface);border:1px solid var(--border);border-radius:16px;margin:10px 0;overflow:hidden}
summary{list-style:none;cursor:pointer;padding:18px;font:700 17px Inter;display:flex;justify-content:space-between;min-height:56px;align-items:center}
summary::-webkit-details-marker{display:none}
summary::after{content:"›";transition:.25s;color:var(--violet2);font-size:22px}
details[open] summary::after{transform:rotate(90deg)}
.res{display:flex;gap:12px;align-items:center;min-height:56px;padding:10px 18px;border-top:1px solid var(--border);color:var(--text);text-decoration:none}
.res .chip{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--violet2);border:1px solid var(--border);padding:3px 8px;border-radius:999px;flex:none}
```
Auto-open first subject; humanise type labels (book→Book PDF, extra_notes→Extra Notes…); add search input + type chips filtering rows client-side.

### P2 — MCQ slabs
```css
#mcq label{display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 16px;margin:8px 0;background:var(--surface2);border:1px solid var(--border);border-radius:14px;cursor:pointer}
#mcq label:has(input:checked){border-color:var(--violet);background:#2e2560}
#mcq input[type=radio]{width:20px;height:20px;flex:none;accent-color:var(--violet)}
```
Then one-at-a-time + correct/wrong states (success #2fd68f / danger #ff6b7a borders) + big score.

### P3 — aesthetic polish (Hashtack editorial language)
Eyebrow labels (`12px uppercase ls .12em violet2`) above section titles; Fraunces italic accent word in each H2; staggered fadeUp via `animation-delay:calc(var(--i)*60ms)` capped; `@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`; logo in cream tile 56px in slim top bar instead of 150px hero on app screens (big logo only on login visual panel).

## Verification before claiming done
Screenshots 390px + 1280px: signed-out (login only), signed-in home, accordion open, MCQ selected/checked; tap every nav item; scroll; install banner dismiss; teacher publish visible; sign out reachable but not primary.
