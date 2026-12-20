# NextStep Learning — UI Redesign Spec (Dark Theme, Mobile + Desktop)

Date: 2026-12-20 · Status: spec only, no code changes in this document
Product: CBSE Classes 6–12, free institute app. Live: https://nextstep-learning-7xz.pages.dev
Stack constraint: single-page `index.html` + `config.js`, Supabase auth (6-digit Gmail code via Brevo), Cloudflare Pages auto-deploy, PWA installable. Redesign must work in vanilla HTML/CSS/JS first; React Bits / Ionic / UI Kitten are pattern sources, not required runtimes.

Brand anchor (final logo): black pencil drawing page→ascending steps, indigo→violet gradient, cream. Dark theme keeps indigo/violet identity; cream becomes text/accent, not background.

---

## 1. Research findings — what competitors do well

### Physics Wallah (PW)
- Batch/course-first IA: goal/category → batch card (name, start date, price, features checklist) → subject tabs → lecture/notes/DPP lists. Card always answers: what, when, for whom, CTA.
- Study page + dashboard for progress tracking; notices, doubt platform, tests are first-class tabs inside a batch, not buried.
- Dark mode is a demanded feature (community dark-mode hacks existed before official rollout; PW later shipped Dark Mode + Study Page updates). Lesson: students study at night; dark is not cosmetic.
- Avoid: PW was penalised for dark patterns (pre-checked donation). NextStep: no pre-checked anything, no confirm-shaming. Trust is the brand for an institute app.
- Borrow: batch-card anatomy for class/subject cards; notices strip; "features checklist" on cards; subject tab bar inside content.

### ALLEN Digital
- Design-system-first: their visual-language work stresses clarity & minimalism, interactive learning, emotional/brand engagement, consistency & scalability, gamification & motivation; sleek minimal UI, vibrant energy, micro-interactions, warm/motivating.
- Course-card structure: name, mode, duration, price, CTA at a glance + visual. Illustration library per surface (onboarding, subjects, course cards, empty states), tested in dark + light.
- Learning loop UI: TEST → REVIEW → REATTEMPT; Improvement Book (mistakes log), flashcards, doubt support, progress bars, performance analytics, re-attempt.
- Borrow: card anatomy (title/meta/CTA/visual), empty-state illustrations (logo steps motif), improvement-book pattern for MCQ wrong answers, dark/light illustration rule (one asset, both themes).

### Unacademy
- IA condensed to 3 buckets from user needs: Planner (today: schedule/live/tests), Self-study (notes/tests/doubts), Profile (progress/analytics). Removed hamburger menu — visible nav only.
- Planner = calendar view + top greeting card with daily stats; profile = goal/level/rank + shortcut tiles; leaderboard pins your own row at bottom, tabs Last 7 days / All time, XP + percentile; streak = week grid of circles, today outlined, achievements with locked badges.
- Study planner, QBank topic-wise practice, performance analysis (correct/incorrect, topic breakdown, percentile), streaks/reminders.
- Borrow: 3-bucket IA (Today / Study / Profile) mapped to Home/Books/Tests/Profile; pinned own-row leaderboard; streak week-grid; greeting+stats top card; no hamburger.

### Cross-cutting edtech home pattern
Design for the study session, not the catalogue: Continue-where-you-left-off card first, Today's plan second, streak/goal third, library below. Every card is a shortcut. Progress = one clear measure + trend + "what to do next" beside weak areas.

---

## 2. Reference repos — how to use each

| Repo | Use for | Do NOT |
|---|---|---|
| DavidHDev/react-bits | Web animation language: GradientText/ShinyText (hero), BlurText/SplitText (login headline), SpotlightCard (class tiles hover), StarBorder (primary CTA / download banner), Aurora/DarkVeil/DotGrid (login background, ONE per page), CountUp (stats), AnimatedContent/FadeContent (card entrance), ClickSpark (MCQ correct tap) | Ship WebGL backgrounds on every screen; run rAF loops offscreen; ignore prefers-reduced-motion. Licence MIT+Commons Clause: use in own app OK, don't resell components. Current app is vanilla — reimplement effects in CSS/JS, or adopt React later and copy components in. |
| ionic-team/ionic-framework | Mobile app structure: ion-tabs bottom tab bar, cards, lists/items, chips, segment control, split-pane (sidebar ≥1024px), CSS-variable theming, dark palette class, safe-area insets, 44px+ touch targets | Add Ionic bundle CSS again — it broke scrolling 2026-12-20. Use Ionic *patterns* in own CSS until/unless app is rebuilt with proper Ionic page structure (ion-app>ion-page>ion-header/ion-content). |
| akveo/react-native-ui-kitten | Eva design-system discipline: semantic tokens (primary/basic/success/info/warning/danger), appearances (filled/outline/ghost), statuses, sizes; runtime dark theme; component state completeness | Rewrite native now. Borrow token naming + state matrix for web CSS variables; reserve for future React Native app. |

Rule from Md: React Bits = web animations, Ionic = mobile design, UI Kitten = component inspiration. One colour scheme everywhere.

---

## 3. Design tokens (dark theme)

```css
:root{
  /* surfaces — indigo-black, never pure #000 */
  --bg:#0d0a1f;            /* page */
  --bg-2:#14102b;          /* raised section */
  --surface:#1b1638;       /* card */
  --surface-2:#241d4a;     /* card hover / input */
  --surface-3:#2e2560;     /* pressed / selected */
  --border:#342a6b;        /* hairline */
  --border-soft:rgba(150,130,255,.16);

  /* brand */
  --indigo:#2b1a8f; --violet:#7b4dff; --violet-2:#9d7bff;
  --grad:linear-gradient(135deg,#3b2a9e,#7b4dff);
  --grad-text:linear-gradient(90deg,#b79cff,#7b4dff,#e8dcc0);

  /* text — cream family from logo */
  --text:#f7ecd7;          /* primary (cream) */
  --text-2:#cfc4e8;        /* secondary lavender-cream */
  --text-3:#9a8fc7;        /* muted / captions */
  --on-violet:#ffffff;

  /* semantic (Eva-style) */
  --success:#2fd68f; --warning:#ffb648; --danger:#ff6b7a; --info:#4cc3ff;

  /* shape / space / motion */
  --r-card:20px; --r-btn:14px; --r-input:12px; --r-chip:999px;
  --pad:16px; --gap:12px;
  --shadow:0 8px 28px rgba(0,0,0,.45);
  --glow:0 0 0 1px rgba(123,77,255,.35),0 8px 32px rgba(123,77,255,.25);
  --ease:cubic-bezier(.22,1,.36,1);
}
```

Contrast rules: body text `--text` on `--bg`/`--surface` (cream on indigo-black, high contrast); `--text-3` only ≥14px captions; violet buttons white text; never violet text on indigo for body copy — use `--violet-2` for links/accents. Cream `#f7ecd7` also = logo tile background so logo sits naturally in a cream rounded square on dark.

Light theme: keep tokens switchable later (Eva/Ionic class toggle pattern); dark is default per Md.

## 4. Typography

- Font: Inter (system fallback `-apple-system,"Segoe UI",Roboto,sans-serif`). Hindi/Devanagari fallback: `"Noto Sans Devanagari"` in stack.
- Scale: Display 32/38 800 (login hero, GradientText) · H1 24/30 750 · H2 19/25 700 · H3 16/22 650 · Body 15/22 400 · Small 13/18 · Caption 12/16 uppercase letter-spacing .08em for eyebrows/labels.
- Numbers (scores, streak, class): tabular-nums, 700.
- Line length max 68ch desktop content; left-align everything except hero/login.

## 5. Layout system + breakpoints

Mobile-first. One column → grid grows; nav transforms, content never reorders confusingly.

| Breakpoint | Layout | Nav |
|---|---|---|
| <640px (phone) | 1 col, 16px gutters, max-w none | Bottom tab bar fixed (Home/Books/Tests/Profile), safe-area padding, content bottom-pad 96px |
| 640–1023px (tablet/large phone) | 2-col card grids, max-w 720px centred | Bottom tab bar |
| ≥1024px (desktop) | Sidebar 260px fixed left + content max-w 1080px, 24px gutters; dashboard 12-col grid | Sidebar (logo, nav, profile, sign out, install CTA); no bottom bar |
| ≥1440px | Content max-w 1200px, right rail 320px (streak/leaderboard/notices) on Home | Sidebar + right rail |

Alignment rules (fixing current bugs):
- CSS grid everywhere; NO percentage-width tiles with inline gaps. `grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px` for class tiles (7 classes: 3+3+1 mobile acceptable only if last row left-aligned same size — prefer `repeat(3,1fr)` mobile, `repeat(4,1fr)` ≥640, `repeat(7,1fr)` desktop single row).
- Every row: icon 40px tile + text block + chevron, `align-items:center`; radio/checkbox `width:20px;height:20px;flex:none` — never inherit full-width input style (root cause of MCQ misalignment).
- Touch targets ≥48px height; buttons full-width mobile, auto desktop.
- Sticky header only on desktop sidebar; mobile top bar slim (logo+name+avatar), hides download banner after install/dismiss (remember dismissal).

## 6. Components

### 6.1 Login (signed-out = ONLY login, nothing else)
Reference: dark purple split panel. Desktop: 55/45 split card centred, max-w 960px, radius 24px, shadow+glow.
- Left visual panel: DarkVeil/Aurora-style animated violet gradient (CSS reimplementation), logo in cream tile 96px, headline "Learn. Rise. Next Step." (BlurText/GradientText), sub "CBSE Classes 6–12 · NCERT books, notes, tests", 3 feature ticks (Books & notes / Daily MCQ / Progress tracking), steps motif watermark.
- Right form panel `--surface`: "Welcome back" H1, "Students and teacher use the same login" small, Gmail input (icon, 52px, radius 12, focus ring violet), primary button "Email me a sign-in code" (gradient, StarBorder effect), divider "or", code input (6 boxes or single input letter-spacing .4em, inputmode=numeric, autocomplete=one-time-code), button "Sign in", note "No password needed. Code expires soon — check Spam/Promotions."
- Mobile: visual panel collapses to top hero 220px (logo+headline), form below in same card; intro swipe screens (3) before form on first visit only, dots indicator, Skip.
- Download banner sits ABOVE login card (dismissible), not inside form. No class tiles, no MCQ, no content DOM-visible before auth (keep auth gate; render app only after session).
- States: sending (spinner in button, disabled), code sent (success chip + resend timer 30s), error (danger border + message under field), wrong code (shake 300ms).

### 6.2 App shell
- Mobile: top bar (logo tile 36px + NextStep Learning + avatar/initials), bottom tabs with icons+labels, active = violet pill behind icon + cream label, inactive `--text-3`. Tabs must scroll/route — Home(top) Books(content) Tests(MCQ) Profile(profile+sign out).
- Desktop: sidebar sections Learn (Home, Books, Tests), Account (Profile, Sign out), bottom install card + teacher badge if role=teacher.
- Teacher vs student: same shell; teacher gets extra "Teacher Dashboard" nav item + publish panel; student never sees it.

### 6.3 Home dashboard (Planner pattern)
Order: 1) Greeting card: "Namaste, {name}" + Class chip + streak flame chip + today's date; gradient border/Spotlight. 2) Continue learning card (last class/subject opened, progress bar, Resume button) — or "Start with your class" if none. 3) Stat row: Chapters done / MCQ score / Streak days (CountUp). 4) Teacher banner/notice card (dismissible per notice). 5) My Class tiles grid (own class highlighted violet, others muted — tap switches browse class). 6) Daily Practice MCQ card. 7) Leaderboard preview (top 3 + pinned own row).
Desktop: greeting full-width; stats 3-col; continue+MCQ 2-col; tiles row; right rail notices/streak/leaderboard ≥1440.

### 6.4 Class tiles
Tile: surface card, big number 28px 800, "Class" caption, subject count small, progress ring or bar bottom. Own class: gradient background, white text, "Your class" chip. Hover desktop: lift translateY(-2px)+glow+Spotlight radial follow. Press: scale .98.

### 6.5 Content list (Books/Notes/Tests)
Organised Class → Subject → Type → Chapter (already sorted in query). UI: subject section headers sticky within list, type filter chips row (All/Books/Notes/Extra/Test/Papers/Videos, segment-control style, horizontal scroll mobile), search input. Row card: type icon tile colour-coded (book violet, notes info, test warning, video danger, paper success), title 15px 600 (2-line clamp), meta small (subject · type), external-link chevron, whole row tappable ≥64px. Chapter progress checkbox right side for books (mark done → progress bar updates). Empty state: steps illustration + "No content yet — teacher will publish soon."
Desktop: 2-col grid of rows; subject headers span full width.

### 6.6 MCQ / Daily Practice
Card per question OR one-question-at-a-time (preferred, quiz pattern): progress dots/bar top (Q 3/5), question 17px 650, options as full-width slabs 56px, letter chip A/B/C/D left, radio visual right-aligned fixed 20px. Selected: violet border+ surface-3 + filled dot. After Check: correct = success border/bg tint + tick, wrong = danger + correct shown, explanation line, ClickSpark on correct. Score hero: big CountUp %, message, Retry + Review wrong (Improvement Book list). Weekly test gets banner + date chip.

### 6.7 Profile
Avatar initials in gradient ring, name/class/school editable form (same input style), My Class card + "I passed — move me to next class" outline button, fee status card (pending = warning chip), install app card, sign out danger-outline button full-width. Teacher: student list rows (name, class, school), fee rows.

### 6.8 Teacher dashboard
Banner editor card, Publish content form (class select, subject, type segment, title, URL — validate https, preview chip), published list with delete, stats row (students, content items, classes). Forms in 2-col desktop, 1-col mobile; labels above inputs, never placeholder-only.

### 6.9 Feedback states
Toast bottom (above tab bar) success/error; skeleton shimmer cards while Supabase loads; offline banner; all buttons loading/disabled states; focus-visible violet ring for keyboard.

## 7. Animation spec (React Bits language, CSS-first)

- Entrance: cards FadeContent/AnimatedContent — opacity 0→1, translateY 14px→0, 500ms var(--ease), stagger 60ms per card (cap 8).
- Hero/login: GradientText animated 6s; Aurora/DarkVeil slow 18s drift, ONE animated background per screen, pause offscreen (IntersectionObserver) + `prefers-reduced-motion` static fallback.
- Micro: button hover brightness/translateY(-1px), press scale .98, 150–200ms; tab switch icon pill slide 250ms; tile Spotlight hover (desktop pointer only); StarBorder rotating conic border on download CTA only.
- MCQ: option select 150ms; correct spark + score CountUp 800ms.
- Page/section change: fade+rise 300ms; no slide-over that breaks scroll. NEVER re-add Ionic bundle CSS; test scroll after every animation change.
- Reduced motion: disable all non-essential animation via media query.

## 8. Accessibility + quality checklist
- Contrast AA for text; focus rings; aria-labels on icon buttons/tabs; labels on all inputs; alt text logo; 200% zoom no horizontal scroll; tap targets ≥48px; colour never sole signal (icons+text on correct/wrong, fee status).
- Verify before claiming done (Md's rule): screenshot signed-out login + signed-in home + MCQ at 390px and 1280px, scroll test, tab clicks, download button, teacher publish visible, sign out visible.

## 9. Implementation order (each = push + Cloudflare deploy + GitHub release)
1. Tokens + shell (dark bg, sidebar/bottom nav, header) — v0.2.0
2. Login split redesign — v0.2.1
3. Home dashboard order + tiles grid fix — v0.2.2
4. Content list chips/search/rows — v0.2.3
5. MCQ one-at-a-time + score — v0.2.4
6. Profile/teacher polish, toasts, skeletons — v0.2.5
Keep every function working at each step; no big-bang rewrite of auth/data code.

## Sources
PW batch/study/dark-mode patterns (pw.live), ALLEN visual-language case study (ankit4design.framer.website/visual-design-allen), Unacademy IA/planner/leaderboard/streak (thehardcopy.co, inspireca.design, App Store listing), React Bits catalog (github.com/DavidHDev/react-bits), Ionic theming/tabs/split-pane (ionicframework patterns), UI Kitten Eva system (github.com/akveo/react-native-ui-kitten).
