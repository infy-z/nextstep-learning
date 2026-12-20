# NextStep Learning — deploy status (updated 2026-12-20, evening IST)

## Live
- Student link: https://nextstep-learning.netlify.app
- Netlify is connected to the private GitHub repo infy-z/nextstep-learning;
  every push to main auto-deploys. Repo stays private.
- Supabase project nextstep-learning (Mumbai, free): fixed schema ran
  successfully, including extra_notes / extra_paper / previous_test types.
  Authentication → URL Configuration: Site URL and redirect URL both set to
  https://nextstep-learning.netlify.app (verified 2026-12-20).

## Sign-in: 6-digit code via Brevo SMTP (done 2026-12-20)
Md rejected magic-link-only sign-in. Brevo free SMTP was connected to
Supabase, both email templates now carry the 6-digit code, sender is
NextStep Learning <zahidmd248@gmail.com>. Md signed in with
zahidmd248@gmail.com and that account was verified/promoted to
role=teacher. 47 content items published (NCERT books 6–12 + CBSE sample
papers Class 10/12); Daily Practice & MCQ test added.

## Remaining steps, in order
1. Push the login-gate fix: MCQ card was outside the signed-in container
   (visible before login); fixed locally in index.html 2026-12-20 evening,
   pending push — Netlify auto-deploys. Verify logged-out view shows only
   sign-in.
2. Test as a student (different email): sign in with code, confirm no
   teacher dashboard, open published content. Test as teacher: banner
   update + publish a PDF, confirm the student sees both.
3. Chapter-wise NCERT PDF links; leaderboard, doubt button, attendance,
   fee dashboard.
4. Tag the GitHub release (v0.1.0) with changelog entry.

## Already fixed and pushed
- Content titles/subjects/URLs are HTML-escaped; only https:// links render
  or publish (blocks script/unsafe links).
- Sign-out button; email trimmed/lowercased; banner/publish errors shown
  instead of silent success.
- Teacher publish types include Extra notes, Extra paper, Previous test PDF
  (schema constraint matches).
