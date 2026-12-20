# NextStep Learning — Python + TypeScript (v0.7.0)

Converted from the single-file HTML app (root `index.html`, v0.6.0, still
live and untouched) to a real two-part application:

```
app/
  backend/    Python FastAPI API
    main.py     /health /api/categories /api/books /api/mcq
                /api/me /api/profile /api/content /api/banner /api/publish
    data.py     10 categories, 98 subcategories, 85 NCERT book codes, MCQ bank
    test_main.py
  frontend/   TypeScript + Vite (no framework, same dark design system)
    src/main.ts   login code, class-only dashboard, categories/subcategories,
                  grouped content, in-app PDF viewer, MCQ, teacher dashboard
    src/body.html page structure   src/style.css design system (from v0.6.0)
    src/data.json offline fallback data
```

## How it fits together
- **Supabase** stays database + auth: 6-digit email code (Brevo SMTP),
  profiles/resources/notices tables, Row Level Security.
- **Python API** is the application layer: content filtering/grouping
  (788 NCERT PDFs grouped by real subject/book/chapter), categories,
  MCQ, profile, banner, teacher publishing. It forwards the signed-in
  user's token to Supabase, so RLS still decides access. No service-role
  key anywhere; only the public publishable key.
- **TypeScript frontend** calls the Python API when `VITE_API_URL` is set,
  and talks to Supabase directly until then — so it can go live before the
  Python host exists and never breaks during migration.

## Run locally
Backend:  `cd app/backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/uvicorn main:app --reload --port 8000`
Tests:    `.venv/bin/python -m pytest -q`  (6 passing)
Frontend: `cd app/frontend && npm install && npm run dev`  (http://localhost:5173)
Build:    `npm run build`  -> `dist/` (verified)

## Deploy (free)
1. **Frontend -> Cloudflare Pages** (same as now): root directory
   `app/frontend`, build command `npm run build`, output `dist`.
   Env: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_URL`
   (set after step 2; empty is fine to start).
2. **Python API -> Render free** (`app/backend/render.yaml` included) or
   Railway / Fly.io / PythonAnywhere. Start command:
   `uvicorn main:app --host 0.0.0.0 --port $PORT`.
   Env: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ALLOWED_ORIGINS`
   (the Cloudflare Pages URL). Note: Render free sleeps when idle, first
   request after sleep is slow — frontend fallback covers that.
3. Set `VITE_API_URL` in Cloudflare to the API URL and redeploy.
4. Add the new frontend URL to Supabase Auth redirect URLs if it changes.

## Android package / APK
Students install the PWA from the live link (Chrome ⋮ -> Install app).
The PWABuilder Google Play package generated earlier stays valid for
Play Store later; regenerate it from the new frontend URL after cutover
so the package points at the TypeScript build. Mention the APK/package
in every GitHub release, per Md's standing rule.
