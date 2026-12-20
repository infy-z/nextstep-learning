/* NextStep Learning v0.8.1 — TypeScript frontend (Vite).
   Python FastAPI backend in ../backend serves categories/content/MCQ and
   teacher actions. Until VITE_API_URL is set, the same features run
   directly against Supabase, so the app never breaks during migration.
   Auth (email code; Supabase OTP length is configurable, currently 8 digits) stays with Supabase + Brevo SMTP. */
import { createClient, type User } from '@supabase/supabase-js';
import './style.css';
import bodyHtml from './body.html?raw';
import data from './data.json';

export const NS_VERSION = '0.8.1';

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
const ADMIN_EMAIL = 'zahidmd248@gmail.com';
const isTeacher = () => profile?.role?.trim().toLowerCase() === 'teacher'
  || me?.email?.trim().toLowerCase() === ADMIN_EMAIL;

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
  const token = ($('code') as HTMLInputElement).value.replace(/[\s-]/g, '');
  // Supabase email OTP length is a project setting (6-10 digits);
  // this project currently sends 8. Never hard-code one length.
  if (!/^\d{6,10}$/.test(token)) return msg('Enter the code from your email exactly as received');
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
  loadProgress();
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


/* ---------- Progress (chapter mark-done + bars) ---------- */
type Chapter = { subject: string; book: string; chapter: number; label: string; key: string };
let progressDone = new Set<string>();
const progKey = (subject: string, chapter: string) => `${subject}|${chapter}`;

async function loadProgress() {
  const list = $('progressList');
  if (!me || !currentClass) { $('progressSummary').textContent = 'Choose your class to track chapters.'; return; }
  try {
    let chapters: Chapter[] = [];
    let doneRows: any[] = [];
    if (API) {
      const d = await api(`/api/progress?class=${currentClass}`);
      chapters = d.chapters; doneRows = d.done;
    } else {
      const [{ data: rows, error }, { data: prog, error: pErr }] = await Promise.all([
        sb.from('resources').select('*').eq('class', currentClass).eq('type', 'book').limit(2000),
        sb.from('progress').select('*').eq('student_id', me.id).eq('class', currentClass),
      ]);
      if (error) throw error; if (pErr) throw pErr;
      doneRows = prog || [];
      const seen = new Set<string>();
      for (const r of prepare(rows as Item[])) {
        if (r.chapter == null) continue;
        const subject = r.subject_display || 'General';
        const label = `${r.book ? r.book + ' · ' : ''}Chapter ${r.chapter}`;
        const key = progKey(subject, label);
        if (seen.has(key)) continue; seen.add(key);
        chapters.push({ subject, book: r.book || '', chapter: r.chapter, label, key });
      }
    }
    progressDone = new Set(doneRows.filter((r: any) => r.done)
      .map((r: any) => progKey(r.subject, r.chapter)));
    renderProgress(chapters);
  } catch (e) {
    list.innerHTML = `<p class="notice">Could not load progress: ${esc((e as Error).message)}</p>`;
  }
}
function renderProgress(chapters: Chapter[]) {
  const total = chapters.length;
  const done = chapters.filter(c => progressDone.has(c.key)).length;
  const pct = total ? Math.round(done * 100 / total) : 0;
  $('progressPct').textContent = total ? `${done}/${total} · ${pct}%` : '';
  ($('progressBarFill') as HTMLElement).style.width = `${pct}%`;
  $('progressBarWrap').setAttribute('aria-valuenow', String(pct));
  $('progressSummary').textContent = total
    ? `Class ${currentClass}: ${done} of ${total} chapters done. Tick a chapter when you finish it.`
    : `No book chapters found for Class ${currentClass} yet.`;
  const bySubject = new Map<string, Chapter[]>();
  for (const c of chapters) bySubject.set(c.subject, [...(bySubject.get(c.subject) || []), c]);
  $('progressList').innerHTML = [...bySubject.keys()].sort().map(subject => {
    const items = bySubject.get(subject)!;
    const d = items.filter(c => progressDone.has(c.key)).length;
    const p = items.length ? Math.round(d * 100 / items.length) : 0;
    return `<details class="subject subject-progress"><summary><span>${esc(subject)}</span>
      <span class="sp-meta">${d}/${items.length} · ${p}%</span></summary>
      <div style="padding:0 16px"><div class="bar small"><div class="bar-fill" style="width:${p}%"></div></div></div>
      <ul class="link-list">${items.map(c => {
        const isDone = progressDone.has(c.key);
        return `<li><label class="chapter-row${isDone ? ' done' : ''}">
          <input type="checkbox" data-progress data-subject="${esc(c.subject)}" data-chapter="${esc(c.label)}" ${isDone ? 'checked' : ''}>
          <span class="link-title">${esc(c.label)}</span>${isDone ? '<span class="pill">Done</span>' : ''}</label></li>`;
      }).join('')}</ul></details>`;
  }).join('');
}
async function toggleProgress(subject: string, chapter: string, done: boolean) {
  if (!me || !currentClass) return;
  const key = progKey(subject, chapter);
  done ? progressDone.add(key) : progressDone.delete(key);
  try {
    if (API) await api('/api/progress', { method: 'PUT',
      body: JSON.stringify({ class: currentClass, subject, chapter, done }) });
    else {
      const { error } = await sb.from('progress').upsert(
        { student_id: me.id, class: currentClass, subject, chapter, done },
        { onConflict: 'student_id,class,subject,chapter' });
      if (error) throw error;
    }
    loadProgress();
  } catch (e) { alert((e as Error).message); loadProgress(); }
}

/* ---------- Fees (student: own only via RLS; teacher: manage) ---------- */
type Fee = { id: number; student_name: string; student_email?: string | null;
             month: string; amount: number | null; paid: boolean; note?: string | null };
const FEE_PLACEHOLDERS = [
  { student_name: 'Adil', month: 'November', note: '' },
  { student_name: 'Samar', month: 'November', note: '' },
  { student_name: 'Asif', month: 'October', note: 'via Adil' },
];
const inr = (n: number | null | undefined) =>
  n == null ? 'Amount to be set' : `₹${Number(n).toLocaleString('en-IN')}`;

async function fetchFees(): Promise<Fee[]> {
  if (API) return (await api('/api/fees')).fees;
  if (isTeacher()) {
    const { data, error } = await sb.from('fees').select('*')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data as Fee[];
  }
  // Student: RLS returns only rows linked to their Gmail (student_email).
  const email = (me?.email || '').toLowerCase();
  const { data, error } = await sb.from('fees').select('*')
    .ilike('student_email', email).order('created_at', { ascending: true });
  if (error) return [];  // migration not run yet: show honest empty state
  return data as Fee[];
}
async function loadFees() {
  $('teacherFees').hidden = !isTeacher();
  try {
    const fees = await fetchFees();
    const due = fees.filter(f => !f.paid);
    const dueAmt = due.reduce((a, f) => a + (Number(f.amount) || 0), 0);
    $('feesDue').textContent = fees.length
      ? (due.length ? `${due.length} due${dueAmt ? ' · ' + inr(dueAmt) : ''}` : 'All paid') : '';
    if (!fees.length) {
      $('feesList').innerHTML = isTeacher()
        ? '<p class="muted">No fee records yet. Add one below, or tap “Add Adil / Samar / Asif placeholders”.</p>'
        : '<p class="muted">No fee record is linked to your Gmail yet. If a fee is due, please clear it with Md sir directly — he can link it here.</p>';
      return;
    }
    $('feesList').innerHTML = fees.map(f => `
      <div class="fee-row">
        <div class="fee-main">
          <div class="fee-title">${esc(isTeacher() ? f.student_name + ' · ' : '')}${esc(f.month)} fee</div>
          <div class="muted">${esc(f.note || '')}${isTeacher() && f.student_email ? ' · ' + esc(f.student_email) : ''}${isTeacher() && !f.student_email ? ' · Gmail not linked (student cannot see yet)' : ''}</div>
        </div>
        <span class="fee-amount">${inr(f.amount)}</span>
        <span class="badge ${f.paid ? 'paid' : 'due'}">${f.paid ? 'Paid' : 'Due'}</span>
        ${isTeacher() ? `<span class="fee-edit">
          <input type="number" min="0" placeholder="₹ amount" value="${f.amount ?? ''}" data-fee-amount="${f.id}" aria-label="Amount for ${esc(f.student_name)}">
          <label><input type="checkbox" data-fee-paid="${f.id}" ${f.paid ? 'checked' : ''}> Paid</label>
          <button type="button" class="secondary small" data-fee-save="${f.id}">Save</button>
          <button type="button" class="secondary small" data-fee-delete="${f.id}">Delete</button>
        </span>` : ''}
      </div>`).join('');
  } catch (e) {
    $('feesList').innerHTML = `<p class="notice">Could not load fees: ${esc((e as Error).message)}</p>`;
  }
}
async function insertFee(row: Record<string, unknown>) {
  if (API) { await api('/api/fees', { method: 'POST', body: JSON.stringify(row) }); return; }
  let { error } = await sb.from('fees').insert(row);
  if (error && /student_email/.test(error.message)) {  // pre-migration DB
    const { student_email, ...rest } = row as any;
    ({ error } = await sb.from('fees').insert(rest));
  }
  if (error) throw error;
}
async function addFee() {
  const name = ($('feeName') as HTMLInputElement).value.trim();
  const month = ($('feeMonth') as HTMLInputElement).value.trim();
  if (!name || !month) return alert('Fill student name and month');
  const amt = ($('feeAmount') as HTMLInputElement).value;
  try {
    await insertFee({ student_name: name, month,
      student_email: ($('feeEmail') as HTMLInputElement).value.trim().toLowerCase() || null,
      amount: amt === '' ? null : Number(amt),
      note: ($('feeNote') as HTMLInputElement).value.trim() || null, paid: false });
    loadFees();
  } catch (e) { alert((e as Error).message); }
}
async function seedFees() {
  try {
    const existing = await fetchFees();
    for (const ph of FEE_PLACEHOLDERS) {
      if (existing.some(f => f.student_name === ph.student_name && f.month === ph.month)) continue;
      await insertFee({ ...ph, student_email: null, amount: null, paid: false });
    }
    loadFees();
  } catch (e) { alert((e as Error).message); }
}
async function saveFee(id: number) {
  const amt = document.querySelector<HTMLInputElement>(`[data-fee-amount="${id}"]`)!.value;
  const paid = document.querySelector<HTMLInputElement>(`[data-fee-paid="${id}"]`)!.checked;
  const patch = { amount: amt === '' ? null : Number(amt), paid };
  try {
    if (API) await api(`/api/fees/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
    else { const { error } = await sb.from('fees').update(patch).eq('id', id);
           if (error) throw error; }
    loadFees();
  } catch (e) { alert((e as Error).message); }
}
async function deleteFee(id: number) {
  if (!confirm('Delete this fee record?')) return;
  try {
    if (API) await api(`/api/fees/${id}`, { method: 'DELETE' });
    else { const { error } = await sb.from('fees').delete().eq('id', id);
           if (error) throw error; }
    loadFees();
  } catch (e) { alert((e as Error).message); }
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
    sendCode, verify, signOut, saveProfile, setBanner, publish, checkMcq, addFee, seedFees,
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
    const fs = t.closest<HTMLElement>('[data-fee-save]');
    if (fs) saveFee(+fs.dataset.feeSave!);
    const fd = t.closest<HTMLElement>('[data-fee-delete]');
    if (fd) deleteFee(+fd.dataset.feeDelete!);
    const pdf = t.closest<HTMLElement>('[data-pdf]');
    if (pdf) openPdf(pdf.dataset.pdf!);
  });
  document.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (t.matches('[data-progress]'))
      toggleProgress(t.dataset.subject!, t.dataset.chapter!, t.checked);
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
  $('profileForm').hidden = isTeacher() || !!(profile?.name && profile?.class && profile?.school);
  $('teacher').hidden = !isTeacher();
  applyClassLayout();
  loadProgress();
  loadFees();
}
init();
