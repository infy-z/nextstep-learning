# NextStep Learning

Free CBSE Classes 6-12 learning app for Md Zahid's institute students.
Compulsory Google sign-in before content, NCERT book PDFs, notes/tests
published by the teacher from an admin dashboard, chapter progress
tracking, fee reminders. YouTube/live classes planned.

Stack: Python FastAPI API (`app/backend`) + TypeScript/Vite frontend (`app/frontend`, PWA) + Supabase (Postgres, email-code auth, PDF storage). Legacy single-file `index.html` v0.6.0 stays live until the new build is verified. See `app/README.md` for architecture + free deploy steps.
Private repository. Every update ships as a versioned release.

Teacher/owner login email: zahidmd248@gmail.com (same login page as students; role=teacher opens dashboard).
