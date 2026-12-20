# NextStep Learning — deploy checklist (prepared 2026-12-20)

## Blocker found before deploy: sign-in code email
The app asks students for a 6-digit code (`verifyOtp`), but Supabase sends a
**magic link by default** — the email template decides link vs code.
Before students use it, in Supabase Dashboard → Authentication → Email Templates:
1. **Magic link or OTP** template: include `{{ .Token }}` (e.g. "Your NextStep
   Learning sign-in code: {{ .Token }}").
2. **Confirm sign up** template: include `{{ .Token }}` the same way — new
   student emails receive this template first.
Source: https://supabase.com/docs/guides/auth/auth-email-passwordless
Also note: Supabase's built-in email sender is rate-limited (testing grade);
add custom SMTP before many students sign in the same day.

## Steps, in order
1. Re-run updated `schema.sql` in Supabase SQL Editor (safe to re-run; adds
   extra_notes / extra_paper / previous_test content types).
2. Edit the two email templates above.
3. Deploy `index.html` + `config.js` to a free static host connected to the
   private repo (Cloudflare Pages or Vercel — GitHub Pages on a private repo
   needs a paid GitHub plan). Set Supabase Authentication → URL Configuration
   Site URL to the deployed link.
4. Md signs in once with zahidmd248@gmail.com, then promote that account:
   `update public.profiles set role='teacher' where id=(select id from auth.users where email='zahidmd248@gmail.com');`
5. Test as a student (different email): sign in, confirm no teacher dashboard,
   open published content. Test as teacher: banner update + publish a PDF,
   confirm the student sees both.
6. Tag the GitHub release (v0.1.0) with changelog entry.

## Fixed in this pass (local, not yet pushed/deployed)
- Content titles/subjects/URLs are HTML-escaped; only https:// links render
  or publish (blocks script/unsafe links).
- Sign-out button; email trimmed/lowercased; banner/publish errors shown
  instead of silent success.
- Teacher publish types now include Extra notes, Extra paper,
  Previous test PDF (schema constraint updated to match).
