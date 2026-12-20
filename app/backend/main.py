"""NextStep Learning Python API (FastAPI).

Supabase stays the database + auth (email 6-digit code via Brevo SMTP).
This API is the application layer Md asked for: categories, content
filtering/grouping, MCQ bank, profile, banner and teacher publishing.

Security model: the frontend logs in with Supabase Auth and sends the
user's access token as `Authorization: Bearer <token>`. Every database
call is forwarded to Supabase PostgREST with THAT token, so Row Level
Security decides what the user may read/write. No service-role key is
used or needed here; only the public publishable key.
"""
import os
import re
from typing import Any, Optional

import httpx
from fastapi import FastAPI, Header, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from data import BOOKS, CATEGORIES, DEFAULT_CLASS, MCQ, SUBCATS

SUPABASE_URL = os.environ.get(
    "SUPABASE_URL", "https://nqqrtyadtqsltsokiajr.supabase.co").rstrip("/")
SUPABASE_KEY = os.environ.get(
    "SUPABASE_ANON_KEY", "sb_publishable_N1vm4UAC5mIwcz4XPZ0DPw_0AsGFlYr")
ORIGINS = [o.strip() for o in os.environ.get(
    "ALLOWED_ORIGINS",
    "https://nextstep-learning-7xz.pages.dev,http://localhost:5173,"
    "http://127.0.0.1:5173").split(",") if o.strip()]

app = FastAPI(title="NextStep Learning API", version="0.7.2")
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS,
                   allow_methods=["*"], allow_headers=["*"])


def _headers(token: str) -> dict:
    return {"apikey": SUPABASE_KEY, "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"}


def require_token(authorization: Optional[str]) -> str:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(401, "Sign in first")
    return authorization.split(" ", 1)[1].strip()


async def sb(token: str, method: str, path: str, **kw) -> Any:
    async with httpx.AsyncClient(timeout=20) as client:
        r = await client.request(
            method, f"{SUPABASE_URL}/rest/v1/{path}",
            headers={**_headers(token), **kw.pop("headers", {})}, **kw)
    if r.status_code >= 400:
        raise HTTPException(r.status_code, r.text[:300])
    return r.json() if r.text else None


async def current_user(token: str) -> dict:
    async with httpx.AsyncClient(timeout=20) as client:
        r = await client.get(f"{SUPABASE_URL}/auth/v1/user",
                             headers=_headers(token))
    if r.status_code >= 400:
        raise HTTPException(401, "Session expired, sign in again")
    return r.json()


# ---------- content classification (ported from v0.5.0/v0.6.0) ----------
PDF_RE = re.compile(r"textbook/pdf/([a-z]{4}\d)(\d\d)\.pdf", re.I)
TYPE_LABEL = {"book": "Book", "notes": "Notes", "extra_notes": "Extra notes",
              "test": "Test", "extra_paper": "Extra paper",
              "previous_test": "Previous test", "video": "Video",
              "handwritten": "Handwritten notes"}


def decorate(r: dict) -> dict:
    out = dict(r)
    out["subject_display"] = (r.get("subject") or "General").strip() or "General"
    out["book"] = None
    out["chapter"] = None
    m = PDF_RE.search(r.get("url") or "")
    if m and m.group(1).lower() in BOOKS:
        subject, book = BOOKS[m.group(1).lower()]
        out["subject_display"], out["book"] = subject, book
        out["chapter"] = int(m.group(2))
        if re.match(r"^ch(apter)?\s*\d*:?$", (r.get("title") or "").strip(), re.I):
            out["title"] = f"Chapter {out['chapter']}"
    out["type_label"] = TYPE_LABEL.get((r.get("type") or "").lower(),
                                       r.get("type") or "")
    out["is_pdf"] = bool(re.search(r"\.pdf($|\?)", r.get("url") or "", re.I))
    return out


def matches(r: dict, category: str, sub: str) -> bool:
    d = decorate(r)
    hay = " ".join(str(x or "") for x in (
        d["subject_display"], d["book"], r.get("subject"), r.get("title"),
        r.get("type"), r.get("url"))).lower()
    s, t = sub.strip().lower(), (r.get("type") or "").lower()

    def has(*ws):
        return any(w in hay for w in ws)

    if "handwritten" in s:
        return t == "handwritten" or "handwritten" in hay
    if category == "NCERT Books & Solutions":
        if "new books" in s or "old books" in s:
            return t == "book"
        if "solution" in s and "exemplar" not in s:
            return has("solution")
        if "notes" in s:
            return t in ("notes", "extra_notes") or has("notes")
        if "exemplar" in s:
            return has("exemplar")
        return t == "book"
    if category == "CBSE":
        if "sample" in s:
            return has("sample")
        if "previous" in s:
            return t == "previous_test" or has("previous", "pyq")
        if "syllabus" in s:
            return has("syllabus")
        if "mcq" in s or "mock" in s:
            return t == "test" or has("mcq", "mock")
        if "revision" in s:
            return has("revision")
        return has(*[w for w in re.split(r"[^a-z]+", s) if len(w) > 3])
    if category in ("JEE", "NEET"):
        if s in ("physics", "chemistry", "maths", "biology"):
            return s in hay or (s == "maths" and "mathematics" in hay)
        if "previous" in s:
            return has("previous", "pyq")
        if "mock" in s:
            return t == "test" or has("mock", "mcq")
        return True
    if category == "Must Study" and "video" in s:
        return t == "video" or has("youtube", "video")
    toks = [w for w in re.split(r"[^a-z]+", s.replace("solution", ""))
            if len(w) > 2]
    return bool(toks) and any(w in hay for w in toks)


def prepare(rows: list) -> list:
    seen, out = set(), []
    for r in rows or []:
        k = str(r.get("url") or "").strip().lower()
        if k in seen or not str(r.get("url", "")).startswith("https://"):
            continue
        seen.add(k)
        out.append(decorate(r))
    out.sort(key=lambda r: (r["subject_display"], r["book"] or "",
                            r["chapter"] or 0, r.get("title") or ""))
    return out


# ---------- public / structure ----------
@app.get("/health")
def health():
    return {"ok": True, "app": "nextstep-learning", "version": "0.7.2"}


@app.get("/api/categories")
def categories():
    return {"categories": [{"name": c, "subcategories": SUBCATS[c],
                            "default_class": DEFAULT_CLASS.get(c)}
                           for c in CATEGORIES]}


@app.get("/api/books")
def books():
    return {"books": {k: {"subject": v[0], "book": v[1]}
                      for k, v in BOOKS.items()}}


@app.get("/api/mcq")
def mcq():
    return {"questions": MCQ}


# ---------- signed-in ----------
@app.get("/api/me")
async def me(authorization: Optional[str] = Header(None)):
    token = require_token(authorization)
    user = await current_user(token)
    rows = await sb(token, "GET",
                    f"profiles?id=eq.{user['id']}&select=*")
    if not rows:
        rows = await sb(token, "POST", "profiles",
                        json={"id": user["id"], "email": user.get("email"),
                              "role": "student"},
                        headers={"Prefer": "return=representation"})
    notice = await sb(token, "GET",
                      "notices?select=*&order=created_at.desc&limit=1")
    return {"user": {"id": user["id"], "email": user.get("email")},
            "profile": rows[0] if rows else None,
            "banner": notice[0]["title"] if notice else None}


class ProfileIn(BaseModel):
    name: Optional[str] = None
    class_: Optional[int] = Field(None, alias="class", ge=6, le=12)
    school: Optional[str] = None


@app.put("/api/profile")
async def save_profile(body: ProfileIn,
                       authorization: Optional[str] = Header(None)):
    token = require_token(authorization)
    user = await current_user(token)
    patch = {k: v for k, v in
             {"name": body.name, "class": body.class_,
              "school": body.school}.items() if v is not None}
    if not patch:
        raise HTTPException(400, "Nothing to save")
    rows = await sb(token, "PATCH", f"profiles?id=eq.{user['id']}",
                    json=patch, headers={"Prefer": "return=representation"})
    return {"profile": rows[0] if rows else None}


@app.get("/api/content")
async def content(class_: int = Query(..., alias="class", ge=6, le=12),
                  category: str = "", subcategory: str = "",
                  authorization: Optional[str] = Header(None)):
    token = require_token(authorization)
    rows = await sb(token, "GET",
                    f"resources?class=eq.{class_}&select=*"
                    "&order=subject.asc,type.asc,title.asc&limit=2000")
    all_rows = prepare(rows)
    if category and subcategory:
        hit = [r for r in all_rows if matches(r, category, subcategory)]
        note = None if hit else (
            f"{subcategory} is not uploaded yet for Class {class_} — "
            "showing closest class content. Teacher can publish it "
            "from the dashboard.")
        return {"class": class_, "category": category,
                "subcategory": subcategory, "exact": bool(hit),
                "note": note, "items": hit or all_rows}
    return {"class": class_, "exact": True, "note": None, "items": all_rows}


class BannerIn(BaseModel):
    text: str = Field(..., min_length=1, max_length=300)


@app.post("/api/banner")
async def banner(body: BannerIn,
                 authorization: Optional[str] = Header(None)):
    token = require_token(authorization)
    await sb(token, "POST", "notices", json={"title": body.text.strip()})
    return {"ok": True}  # RLS: only teacher role can insert


class PublishIn(BaseModel):
    class_: int = Field(..., alias="class", ge=6, le=12)
    subject: str = Field(..., min_length=1)
    title: str = Field(..., min_length=1)
    type: str = "notes"
    url: str

    def check_url(self):
        if not self.url.startswith("https://") or " " in self.url:
            raise HTTPException(400, "Link must start with https://")
        if self.type not in TYPE_LABEL:
            raise HTTPException(400, "Unknown content type")


@app.post("/api/publish")
async def publish(body: PublishIn,
                  authorization: Optional[str] = Header(None)):
    body.check_url()
    token = require_token(authorization)
    rows = await sb(token, "POST", "resources",
                    json={"class": body.class_, "subject": body.subject.strip(),
                          "title": body.title.strip(), "type": body.type,
                          "url": body.url.strip()},
                    headers={"Prefer": "return=representation"})
    return {"ok": True, "item": rows[0] if rows else None}
