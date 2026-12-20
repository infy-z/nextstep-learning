# NextStep Learning — Final Pre-Implementation Plan
Date: 2026-12-20. Sources recalled: NCERT direct PDFs (789), Collegedunia notes/handwritten, LearnCBSE, Vedantu solutions, CBSE sample papers, React Bits/Ionic/UI Kitten, PW/Allen/Unacademy, UI-CRITIQUE/QA-REPORT/FEATURES-PDF.

## Verdict: what is good for us
| Source | Use | Why / caution |
|---|---|---|
| NCERT ncert.nic.in/textbook/pdf/<code><nn>.pdf | PRIMARY Books | Official, direct .pdf opens instantly, free. Spot-check chapter counts (rationalisation). |
| Collegedunia notes | Notes section | Chapter-wise hubs, 2026-27 handwritten pages. Website links (not direct PDF) acceptable here; label source. |
| Collegedunia handwritten | NEW Handwritten Notes section | Md requested. Separate type so students find revision notes fast. Hub links all chapters. |
| CBSE cbseacademic SQP PDFs | Papers | Official direct PDF pattern ClassX/XII_2025_26/<Subject>-SQP.pdf + -MS.pdf. Verify filenames. |
| Vedantu RS Aggarwal/RD Sharma solutions | Extra Books/Solutions | Solutions pages only. NO pirated RD Sharma/RS Aggarwal/SL Arora book PDFs. |
| LearnCBSE | Backup only | Aggregator duplicating NCERT; use only if NCERT code missing. Avoid clutter. |
| React Bits | Web animation patterns | Spotlight/GradientText/StarBorder vanilla CSS; one animated bg/page, reduced-motion. |
| Ionic | Mobile patterns only | Tabs/cards/split-pane/safe-area. NEVER bundle CSS (broke scrolling). |
| UI Kitten/Eva | Tokens/state matrix | Semantic colors, appearances/sizes. |
| PW/Allen/Unacademy | IA patterns | Continue-first dashboard, streak, TEST→REVIEW→REATTEMPT, planner, leaderboard pinned row. No dark patterns. |

## Final content architecture (student view)
Class (auto from profile, no tiles) → Subject accordion → 5 sections in order:
1. **Books** type=book — direct NCERT chapter PDFs only (789). Title: Ch N — Name.
2. **Notes** type=notes — Collegedunia chapter-wise notes hubs.
3. **Handwritten Notes** type=handwritten_notes — NEW. Collegedunia handwritten hubs (Class 6-11 found; expand 10/12). Requires adding type value (text column, no schema change if type is text; verify check constraint).
4. **Extra Books / Solutions** type=extra_notes — RS Aggarwal/RD Sharma/SL Arora solutions, NCERT Exemplar PDFs.
5. **Papers** type=extra_paper / previous_test — CBSE sample + PYQ direct PDFs, marking schemes.
Teacher publish form must offer all 5 types. Search + type chips above accordion. Link rows ≥44px, source label (NCERT/Collegedunia/CBSE), PDF icon for direct PDFs.

## Implementation order
1. Clean CSS rebuild (UI-CRITIQUE v3 tokens), login-only signed-out, desktop sidebar ≥1024, bottom nav mobile.
2. QA P0: notices query (done), remove move-class card, teacher class selector, saveProfile reload content, installApp dedupe, schema school column.
3. Content replace: delete website-page book links, insert 789 direct PDFs + notes/handwritten/solutions/papers, dedupe on conflict do nothing, https only.
4. Verify 390px + 1280px screenshots, scroll, tabs, download, sign-out, student vs teacher.
5. Release v0.3.0 with changelog; every update = release.

## Gaps
Hindi/History/IT Collegedunia hubs missing — targeted search before insert. Handwritten Class 10/12 expansion. CBSE SQP filenames per subject verify. NCERT host spot-open on phone (VM unreachable).
