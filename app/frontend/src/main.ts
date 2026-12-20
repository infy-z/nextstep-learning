/* NextStep Learning v0.7.2 — TypeScript frontend (Vite).
   Python FastAPI backend in ../backend serves categories/content/MCQ and
   teacher actions. Until VITE_API_URL is set, the same features run
   directly against Supabase, so the app never breaks during migration.
   Auth (6-digit email code) stays with Supabase + Brevo SMTP. */
import { createClient, type User } from '@supabase/supabase-js';
import './style.css';
import bodyHtml from './body.html?raw';
import data from './data.json';

export const NS_VERSION = '0.7.2';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
  ?? 'https://nqqrtyadtqsltsokiajr.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
  ?? 'sb_publishable_N1vm4UAC5mIwcz4XPZ0DPw_0AsGFlYr';
const API: string = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

type Profile = { id: string; email: string; name?: string; class?: number;
                 school?: string; role: string };
type Item = { subject?: string; title?: string; type?: string; url?: string;
              subject_display?: string; book?: string | null;
              chapter?: number | null; type_label?: string; is_pdf?: boolean };
type Mcq = { question: string; options: string[]; answer: number };

const SUBCATS = data.subcats as Record<string, string[]>;
const BOOKS = data.books as unknown as Record<string, [string, string]>;
let mcqBank: Mcq[] = data.mcq as Mcq[];

let me: User | null = null;
let profile: Profile | null = null;
let currentClass: number | null = null;
let currentCat = '';
let deferredInstall: Event | null = null;

const $ = (id: string) => document.getElementById(id)!;
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const safeUrl = (u: string) => {
  try { const x = new URL(u); return x.protocol === 'https:' ? x.href : null; }
  catch { return null; }
};
const isTeacher = () => profile?.role === 'teacher';

async function api(path: string, init: RequestInit = {}): Promise<any> {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(`${API}${path}`, { ...init, headers: {
    'Content-Type': 'application/json',
    ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
    ...(init.headers ?? {}) } });
  if (!r.ok) throw new Error((await r.text()).slice(0, 200));
  return r.json();
}

/* ---------- content classification (fallback when API not deployed) ---- */
function decorate(r: Item): Item {
  const out: Item = { ...r, subject_display: (r.subject || 'General').trim() || 'General',
                      book: null, chapter: null };
  const m = String(r.url || '').match(/textbook\/pdf\/([a-z]{4}\d)(\d\d)\.pdf/i);
  if (m && BOOKS[m[1].toLowerCase()]) {
    const [subject, book] = BOOKS[m[1].toLowerCase()];
    out.subject_display = subject; out.book = book; out.chapter = +m[2];
    if (/^ch(apter)?\s*\d*:?$/i.test((r.title || '').trim()))
      out.title = `Chapter ${out.chapter}`;
  }
  out.is_pdf = /\.pdf($|\?)/i.test(r.url || '');
  return out;
}
function matches(r: Item, cat: string, sub: string): boolean {
  const d = decorate(r);
  const hay = [d.subject_display, d.book, r.subject, r.title, r.type, r.url]
    .join(' ').toLowerCase();
  const s = sub.trim().toLowerCase(), t = (r.type || '').toLowerCase();
  const has = (...ws: string[]) => ws.some(w => hay.includes(w));
  if (s.includes('handwritten')) return t === 'handwritten' || hay.includes('handwritten');
  if (cat === 'NCERT Books & Solutions') {
    if (s.includes('exemplar')) return has('exemplar');
    if (s.includes('books')) return t === 'book';
    if (s.includes('solution')) return has('solution');
    if (s.includes('notes')) return t.includes('notes') || has('notes');
    return t === 'book';
  }
  if (cat === 'CBSE') {
    if (s.includes('sample')) return has('sample');
    if (s.includes('previous')) return t === 'previous_test' || has('previous', 'pyq');
    if (s.includes('syllabus')) return has('syllabus');
    if (s.includes('mcq') || s.includes('mock')) return t === 'test' || has('mcq', 'mock');
    if (s.includes('revision')) return has('revision');
  }
  if (cat === 'JEE' || cat === 'NEET') {
    if (['physics', 'chemistry', 'maths', 'biology'].includes(s))
      return hay.includes(s) || (s === 'maths' && hay.includes('mathematics'));
    if (s.includes('previous')) return has('previous', 'pyq');
    if (s.includes('mock')) return t === 'test' || has('mock', 'mcq');
    return true;
  }
  if (cat === 'Must Study' && s.includes('video'))
    return t === 'video' || has('youtube', 'video');
  const toks = s.replace(/solution/g, '').split(/[^a-z]+/).filter(w => w.length > 2);
  return toks.some(w => hay.includes(w));
}
function prepare(rows: Item[]): Item[] {
  const seen = new Set<string>(); const out: Item[] = [];
  for (const r of rows || []) {
    const k = String(r.url || '').trim().toLowerCase();
    if (seen.has(k) || !String(r.url || '').startsWith('https://')) continue;
    seen.add(k); out.push(decorate(r));
  }
  return out.sort((a, b) =>
    (a.subject_display || '').localeCompare(b.subject_display || '')
    || (a.book || '').localeCompare(b.book || '')
    || (a.chapter || 0) - (b.chapter || 0));
}

/* ---------- auth ---------- */
async function sendCode() {
  const email = ($('email') as HTMLInputElement).value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg('Enter a valid Gmail ID first');
  const btn = document.querySelector<HTMLButtonElement>('[data-action="sendCode"]');
  if (btn) btn.disabled = true;
  try {
    const { error } = await sb.auth.signInWithOtp({ email });
    msg(error ? error.message : 'Code sent. Check your email.');
  } finally { if (btn) setTimeout(() => { btn.disabled = false; }, 30000); }
}
async function verify() {
  const email = ($('email') as HTMLInputElement).value.trim().toLowerCase();
  const token = ($('code') as HTMLInputElement).value.trim();
  if (!/^\d{6}$/.test(token)) return msg('Enter the 6-digit code from your email');
  const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' });
  if (error) return msg(error.message);
  location.reload();
}
function msg(t: string) { $('msg').textContent = t; }
async function signOut() { await sb.auth.signOut(); location.reload(); }

/* ---------- profile / class ---------- */
async function saveProfile() {
  const name = ($('pname') as HTMLInputElement).value.trim();
  const cls = parseInt(($('pclass') as HTMLInputElement).value, 10);
  const school = ($('pschool') as HTMLInputElement).value.trim();
  if (!name || !school || !(cls >= 6 && cls <= 12)) return alert('Fill name, class 6-12 and school');
  if (API) await api('/api/profile', { method: 'PUT',
    body: JSON.stringify({ name, class: cls, school }) });
  else {
    const { error } = await sb.from('profiles')
      .update({ name, class: cls, school }).eq('id', me!.id);
    if (error) return alert(error.message);
  }
  location.reload();
}
function renderClassTiles() {
  $('classes').innerHTML = [6, 7, 8, 9, 10, 11, 12].map(c =>
    `<button type="button" class="tile c${c}${c === currentClass ? ' selected' : ''}" data-class="${c}" aria-pressed="${c === currentClass}">
       <span class="tile-num">${c}</span><span class="tile-label">Class ${c}</span></button>`).join('');
}
function applyClassLayout() {
  const hasClass = !!profile?.class;
  // Returning student: only their class. Teacher: all tiles to manage.
  $('classCard').hidden = !(isTeacher() || !hasClass);
  $('myClassCard').hidden = !hasClass || isTeacher();
  if (hasClass) $('myClassLabel').textContent = `Class ${profile!.class}`;
  currentClass = profile?.class ?? currentClass;
  $('cats').hidden = !currentClass;
  if (!currentCat) $('contentCard').hidden = true;
  renderClassTiles();
}
async function pickClass(c: number) {
  currentClass = c;
  if (!isTeacher() && me) {
    if (API) await api('/api/profile', { method: 'PUT',
      body: JSON.stringify({ class: c }) }).catch(() => {});
    else await sb.from('profiles').update({ class: c }).eq('id', me.id);
    if (profile) profile.class = c;
  }
  applyClassLayout();
  if (currentCat) showCat(currentCat);
}

/* ---------- categories / content ---------- */
function renderCats() {
  $('catGrid').innerHTML = Object.keys(SUBCATS).map(c =>
    `<button type="button" class="tile" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}
function showCat(cat: string) {
  currentCat = cat;
  const subs = SUBCATS[cat] || [];
  $('content').innerHTML =
    `<p class="muted">Class ${currentClass ?? ''} › ${esc(cat)}</p>
     <div class="grid sub-grid">${subs.map(s =>
       `<button type="button" class="tile" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}
     </div>`;
  $('contentCard').hidden = false;
  $('contentCard').scrollIntoView({ behavior: 'smooth' });
}
function renderRows(items: Item[], note: string | null, cat: string, sub: string) {
  const bySubject = new Map<string, Item[]>();
  for (const r of items) {
    const k = r.subject_display || 'General';
    bySubject.set(k, [...(bySubject.get(k) || []), r]);
  }
  const head = `<p class="crumb">Class ${currentClass} › ${esc(cat)} › ${esc(sub)}
       <button type="button" class="secondary small" data-backcat="1">← Back to sections</button></p>`
    + (note ? `<p class="notice">${esc(note)}</p>` : '');
  if (!items.length) {
    $('content').innerHTML = head + '<p class="muted">No content uploaded yet for this section.</p>';
    return;
  }
  $('content').innerHTML = head
    + [...bySubject.keys()].sort().map(subject => {
        let lastBook: string | null | undefined; let inner = '';
        for (const r of bySubject.get(subject)!) {
          if (r.book !== lastBook) {
            lastBook = r.book;
            if (r.book) inner += `<div class="book-head">${esc(r.book)}</div>`;
          }
          const u = safeUrl(r.url || ''); if (!u) continue;
          const pills = (r.is_pdf ? '<span class="pill pill-pdf">PDF</span>' : '')
            + (r.type_label ? `<span class="pill">${esc(r.type_label)}</span>` : '');
          inner += r.is_pdf
            ? `<li data-row><button type="button" class="link-row link-btn" data-pdf="${esc(u)}"><span class="link-title">${esc(r.title)}</span>${pills}</button></li>`
            : `<li data-row><a class="link-row" href="${esc(u)}" target="_blank" rel="noopener"><span class="link-title">${esc(r.title)}</span>${pills}</a></li>`;
        }
        return `<details class="subject"><summary><span>${esc(subject)}</span>
                <span class="count-pill">${bySubject.get(subject)!.length}</span></summary>
                <ul class="link-list">${inner}</ul></details>`;
      }).join('');
}
async function showSub(cat: string, sub: string) {
  if (!currentClass) {
    const def: Record<string, number> = { JEE: 12, NEET: 12, CUET: 12, UPSC: 12,
                                          'Scholarship & Olympiad': 10 };
    currentClass = def[cat] ?? 10;
  }
  $('content').innerHTML = '<p class="muted">Loading…</p>';
  try {
    if (API) {
      const d = await api(`/api/content?class=${currentClass}`
        + `&category=${encodeURIComponent(cat)}&subcategory=${encodeURIComponent(sub)}`);
      renderRows(d.items, d.note, cat, sub);
    } else {
      const { data: rows, error } = await sb.from('resources').select('*')
        .eq('class', currentClass).order('subject').order('type').order('title')
        .limit(2000);
      if (error) throw error;
      const all = prepare(rows as Item[]);
      const hit = all.filter(r => matches(r, cat, sub));
      renderRows(hit.length ? hit : all,
        hit.length ? null
          : `${sub} is not uploaded yet for Class ${currentClass} — showing closest class content.`,
        cat, sub);
    }
  } catch (e) {
    $('content').innerHTML = `<p class="notice">Could not load content: ${esc((e as Error).message)}</p>`;
  }
  $('contentCard').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- teacher ---------- */
async function setBanner() {
  const text = ($('btext') as HTMLInputElement).value.trim();
  if (!text) return alert('Write banner text first');
  try {
    if (API) await api('/api/banner', { method: 'POST', body: JSON.stringify({ text }) });
    else { const { error } = await sb.from('notices').insert({ title: text });
           if (error) throw error; }
    $('banner').textContent = text; alert('Banner updated for students');
  } catch (e) { alert((e as Error).message); }
}
async function publish() {
  const body = { class: parseInt(($('rclass') as HTMLInputElement).value, 10),
    subject: ($('rsubject') as HTMLInputElement).value.trim(),
    title: ($('rtitle') as HTMLInputElement).value.trim(),
    type: ($('rtype') as HTMLSelectElement).value,
    url: ($('rurl') as HTMLInputElement).value.trim() };
  if (!(body.class >= 6 && body.class <= 12) || !body.subject || !body.title) return alert('Fill class 6-12, subject and title');
  if (!safeUrl(body.url)) return alert('Link must start with https://');
  try {
    if (API) await api('/api/publish', { method: 'POST', body: JSON.stringify(body) });
    else { const { error } = await sb.from('resources').insert(body);
           if (error) throw error; }
    alert('Published for students');
  } catch (e) { alert((e as Error).message); }
}

/* ---------- MCQ / PDF / install ---------- */
function renderMcq() {
  $('mcq').innerHTML = mcqBank.map((q, i) =>
    `<div class="q"><p class="q-text">${i + 1}. ${esc(q.question)}</p><div class="options">
     ${q.options.map((o, j) => `<label class="option">
       <input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('')}
     </div></div>`).join('');
}
function checkMcq() {
  let score = 0;
  mcqBank.forEach((q, i) => {
    const picked = document.querySelector<HTMLInputElement>(`input[name=q${i}]:checked`);
    document.querySelectorAll(`input[name=q${i}]`).forEach(inp => {
      const lab = inp.closest('.option'); if (!lab) return;
      lab.classList.remove('correct', 'wrong');
      if (+(inp as HTMLInputElement).value === q.answer) lab.classList.add('correct');
      else if ((inp as HTMLInputElement).checked) lab.classList.add('wrong');
    });
    if (picked && +picked.value === q.answer) score++;
  });
  const answered = mcqBank.filter((_, i) =>
    document.querySelector(`input[name=q${i}]:checked`)).length;
  $('score').textContent = `Score: ${score}/${mcqBank.length}`
    + (answered < mcqBank.length ? ` · ${mcqBank.length - answered} unanswered` : '');
}
function openPdf(u: string) {
  $('wm').textContent = `NextStep Learning · ${me?.email ?? ''}`;
  ($('pdfFrame') as HTMLIFrameElement).src = `${u.split('#')[0]}#toolbar=0&navpanes=0`;
  $('pdfViewer').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closePdf() {
  $('pdfViewer').hidden = true;
  ($('pdfFrame') as HTMLIFrameElement).src = '';
  document.body.style.overflow = '';
}
async function installApp() {
  const prompt = deferredInstall as any;
  if (prompt?.prompt) { prompt.prompt(); return; }
  alert('To download: tap Chrome menu ⋮ → Install app / Add to Home screen. '
      + 'iPhone: Safari Share → Add to Home Screen.');
}

/* ---------- boot ---------- */
async function init() {
  document.body.dataset.version = NS_VERSION;
  document.getElementById('root')!.innerHTML = bodyHtml;
  renderClassTiles(); renderCats(); renderMcq();
  if (API) {  // Python API is source of truth when deployed
    api('/api/mcq').then(d => { mcqBank = d.questions; renderMcq(); }).catch(() => {});
  }
  const actions: Record<string, () => void> = {
    sendCode, verify, signOut, saveProfile, setBanner, publish, checkMcq,
    closePdf, installApp,
    toggleChangeClass: () => { $('classCard').hidden = !$('classCard').hidden; },
    home: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    dashboard: () => $(isTeacher() ? 'teacher' : 'cats')
      .scrollIntoView({ behavior: 'smooth' }),
  };
  document.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const act = t.closest<HTMLElement>('[data-action]');
    if (act?.dataset.action === 'scroll')
      $(act.dataset.target!).scrollIntoView({ behavior: 'smooth' });
    else if (act) actions[act.dataset.action!]?.();
    const cls = t.closest<HTMLElement>('[data-class]');
    if (cls) pickClass(+cls.dataset.class!);
    const cat = t.closest<HTMLElement>('[data-cat]');
    if (cat) showCat(cat.dataset.cat!);
    const sub = t.closest<HTMLElement>('[data-sub]');
    if (sub) showSub(currentCat, sub.dataset.sub!);
    if (t.closest('[data-backcat]')) showCat(currentCat);
    const pdf = t.closest<HTMLElement>('[data-pdf]');
    if (pdf) openPdf(pdf.dataset.pdf!);
  });
  $('contentSearch').addEventListener('input', e => {
    const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
    document.querySelectorAll<HTMLElement>('[data-row]').forEach(row => {
      row.hidden = !!q && !row.textContent!.toLowerCase().includes(q);
    });
    document.querySelectorAll<HTMLElement>('details.subject').forEach(d => {
      const any = [...d.querySelectorAll<HTMLElement>('[data-row]')]
        .some(r => !r.hidden);
      d.hidden = !!q && !any;
      if (q && any) (d as HTMLDetailsElement).open = true;
    });
  });
  $('email').addEventListener('keydown', e => {
    if ((e as KeyboardEvent).key === 'Enter') sendCode();
  });
  $('code').addEventListener('keydown', e => {
    if ((e as KeyboardEvent).key === 'Enter') verify();
  });
  document.addEventListener('keydown', e => {
    if ((e as KeyboardEvent).key === 'Escape' && !$('pdfViewer').hidden) closePdf();
  });
  if ('serviceWorker' in navigator)
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferredInstall = e; $('installBtn').hidden = false;
  });
  $('installBtn').addEventListener('click', installApp);
  document.addEventListener('contextmenu', e => {
    if (!$('pdfViewer').hidden) e.preventDefault();
  });

  const { data: { user } } = await sb.auth.getUser();
  me = user;
  if (!me) return;  // signed-out: login only
  document.body.classList.remove('signed-out');
  let apiOk = false;
  if (API) {
    try {
      const d = await api('/api/me');
      profile = d.profile; apiOk = true;
      if (d.banner) $('banner').textContent = d.banner;
    } catch { /* Python API down: fall back to Supabase direct */ }
  }
  if (!apiOk) {
    let { data: p } = await sb.from('profiles').select('*').eq('id', me.id).single();
    if (!p) {
      await sb.from('profiles').insert({ id: me.id, email: me.email, role: 'student' });
      p = (await sb.from('profiles').select('*').eq('id', me.id).single()).data;
    }
    profile = p as Profile;
    const { data: n } = await sb.from('notices').select('*')
      .order('created_at', { ascending: false }).limit(1);
    if (n?.[0]?.title) $('banner').textContent = n[0].title;
  }
  $('who').textContent = profile?.name
    ? `Hello, ${profile.name}${isTeacher() ? ' (Teacher)' : ''}` : (me.email ?? '');
  $('profileForm').hidden = !!(profile?.name && profile?.class && profile?.school);
  $('teacher').hidden = !isTeacher();
  applyClassLayout();
}
init();
