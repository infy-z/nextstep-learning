# Changelog
## v0.8.1 - 2026-12-21
- **Login fix**: Supabase project sends an 8-digit email OTP (OTP length is a Supabase Auth setting, 6-10 digits), but v0.7.2 QA validation only accepted exactly 6 digits, so admin/students could not sign in. Login now accepts 6-10 digit codes (spaces/hyphens stripped) and passes the exact code to Supabase verifyOtp
- Teacher detection hardened: role check is case/space-insensitive and admin zahidmd248@gmail.com always sees teacher dashboard; profile form no longer blocks teacher
- To make codes 6 digits again (optional): Supabase Dashboard > Authentication > Providers > Email > Email OTP length = 6; app works either way
- Android package / APK: PWA installable from live link; regenerate PWABuilder package from live URL for Play Store later
## v0.8.0 - 2026-12-21
- **Real Progress**: chapter list per subject/book for the student's class (from NCERT book PDFs), tick chapter done, overall + per-subject progress bars with %, saved in Supabase `progress` table (own-row RLS, teacher can read all)
- **Real Fees**: student sees only their own fee status (Paid/Due, amount, month) linked by Gmail via new `fees.student_email` + RLS policy; teacher manages all fees in-app (add record, edit amount, mark paid, delete) with Adil November / Samar November / Asif October (via Adil) placeholders, amounts left blank/editable, never invented
- Backend: `GET/PUT /api/progress`, `GET/POST/PATCH/DELETE /api/fees` (token forwarded, RLS decides); frontend works via API or Supabase direct
- Database: run `migration-v0.8.0-progress-fees.sql` once in Supabase SQL Editor (adds student_email, student-own-fees policy, placeholders, school column + handwritten type fixes); safe to re-run
- Android package / APK: PWA installable from live link; regenerate PWABuilder package from live URL for Play Store later
## v0.7.2 - 2026-12-21
- QA test pass (design skills + APK-REVERSE.md): fixed class tiles missing colours/selected state, content accordion + MCQ markup not matching design system, NCERT Exemplar filter swallowed by Books/Solution, duplicate-URL dedupe, login email/6-digit validation + Enter key + resend cooldown, API-down fallback to Supabase, teacher publish validation + Handwritten notes type, PDF viewer Esc close, search hides empty subjects, empty-section state
- Bottom nav fixed: Progress/Fees now open real sections (were scrolling to Content/MCQ), Dashboard opens teacher dashboard or student categories
- PWA: manifest PNG icons 192/512 restored, service worker registered
- Backend: publish type whitelist, version 0.7.2, QA tests added (7 passing)
- Android package / APK: PWA installable from live link; regenerate PWABuilder package from live URL for Play Store later
## v0.7.1 - 2026-12-21
- SEO: meta title/description/keywords, Open Graph, Twitter card, canonical https://nextstep-learning-7xz.pages.dev, robots.txt, sitemap.xml, JSON-LD EducationalOrganization + WebApplication in root index.html and app/frontend (public/ robots+sitemap) so Google can index the live page
- Android package / APK: PWA installable from live link; PWABuilder Play package to regenerate after TypeScript cutover
## v0.7.0 - 2026-12-21
- **Python + TypeScript conversion**: whole app rebuilt from single HTML file into `app/backend` (Python FastAPI API: categories, content filtering/grouping, MCQ, profile, banner, teacher publish) + `app/frontend` (TypeScript + Vite, same dark design, login code, class-only dashboard, categories/subcategories, PDF viewer, MCQ, teacher dashboard)
- Supabase stays database + 6-digit code auth; Python API forwards the user's token so Row Level Security still applies; no service-role key used
- Frontend works with or without the Python API deployed (VITE_API_URL), so migration cannot break students; old root index.html v0.6.0 stays live until the new build is verified on the live link
- Verified: backend 6/6 pytest passing, uvicorn /health + /api/categories live-checked, TypeScript `npm run build` succeeds
- Deploy: frontend Cloudflare Pages (app/frontend, dist), Python API Render free (render.yaml included) / Railway / Fly.io
- Android package / APK: PWA installable from live link; PWABuilder Play package generated earlier, regenerate from new frontend URL after cutover for Play Store later
## v0.6.0 - 2026-12-21
- Design-skills pass: installed + applied jakubkrehel better-*, ui-ux-pro-max, oil-ui/oil-ux, impeccable, taste-skill, anthropics frontend-design (audit in DESIGN-SKILLS.md); Md dark indigo/violet + cream + Fraunces/Inter identity kept
- Removed side-stripe category borders, glyph chevron/close, gradient washes, italic accent word, all-caps labels; solid surfaces, drawn chevron, SVG bottom-nav icons, sentence-case pills
- Accessibility: class-tile colours + placeholder now >=4.5:1 contrast, touch targets >=44px, skip-to-content, hover only on hover-capable pointers, reduced-motion + forced-colors support, concentric radii, tabular numbers
- One primary action per view: Sign in filled, Send code secondary
- Android package: PWA installable from live link; PWABuilder Play package generated earlier for Play Store later
## v0.5.0 - 2026-12-21
- Ruthless UI rebuild: 11 stacked style blocks replaced by ONE dark design system (no !important wars, no hover-jump, no rainbow category tiles)
- Aligned grids: class tiles 3-col mobile / 7-col desktop, categories 2/5, subcategories 2/4, equal-height tiles, split login, fixed 4-column bottom nav with safe-area, MCQ option cards with correct/wrong states
- Md correction: returning student with saved class sees ONLY their class chip + categories — no class tiles; tiles only first-time/no class or via Change class (choice saved to profile); teacher keeps all class tiles
- Content links fixed: 788 NCERT PDFs stored as subject "NCERT Book" / title "Ch 01:" now display grouped by real subject + book (85 book codes mapped) with Chapter N titles, deduped by URL, chapters sorted; PDF/type pills; live search inside content
- Signed-out is login-only via CSS (interval hack removed); duplicate installApp removed (real install prompt works); move-to-next-class card removed; PDF watermark includes student email
- Android package: PWA installable from live link; PWABuilder Play package generated earlier for Play Store later
## v0.4.4 - 2026-12-21
- APK category flow wired: class tile -> category -> subcategory tile -> filtered content from Supabase
- Fixed category tiles passing undefined `c`; subcategory tiles now clickable (91 subcategories + Handwritten Notes)
- Subcategory filters: NCERT books/solutions/notes/handwritten/exemplar, CBSE sample & previous papers, syllabus, MCQ/mock, videos, JEE/NEET subjects, author solutions; honest fallback note when exact section not uploaded yet
- PDF links open in in-app viewer (no download toolbar); breadcrumb + back-to-sections; class switch reloads open subcategory
- Android package: PWA installable from live link; PWABuilder Play package generated earlier for Play Store later
## v0.4.0-v0.4.3 - 2026-12-21
- APK reverse-engineered (APK-REVERSE.md); categories + 91 subcategories added to app
## v0.1.0 - 2026-12-20
- Compulsory Gmail sign-in with 6-digit code (Brevo SMTP)
- Teacher dashboard: banner, publish notes/papers/tests/videos
- 47 NCERT/CBSE content items Classes 6-12
- Daily Practice MCQ, student profile (name/class/school), class promotion
- Final logo, cream/indigo/violet theme, Ionic design system, installable PWA
