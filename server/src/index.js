import { adminPage } from './admin.js';
import { WORDS } from './words.js';

// The EmpowerHER data service: one small Cloudflare Worker and one D1 database.
//
// What it keeps, and nothing else:
// - counts: how many people started and finished, per week. No code and no person attached.
// - answers and feedback: only from people who said yes, under a random code. Never a name.
// - accounts: for the web test version only. A username, a scrambled password and her place in the course.
// It never saves IP addresses, nicknames, recordings, photos, ideas or money numbers.

const DAY_MS = 86_400_000;
const LOCK_MS = 15 * 60_000;
const MAX_TRIES = 10;
const MAX_BODY = 20_000;
/** Most of each kind per day, so nobody can fill the database. Far above what this project needs. */
const DAILY = { signup: 300, count: 2000, answers: 5000, feedback: 500 };

const TABLES = [
  `CREATE TABLE IF NOT EXISTS counts (round TEXT, week TEXT, event TEXT, n INTEGER NOT NULL, PRIMARY KEY (round, week, event))`,
  `CREATE TABLE IF NOT EXISTS answers (code TEXT, question TEXT, value INTEGER NOT NULL, week TEXT, round TEXT, PRIMARY KEY (code, question))`,
  `CREATE TABLE IF NOT EXISTS feedback (code TEXT PRIMARY KEY, data TEXT NOT NULL, week TEXT, round TEXT)`,
  `CREATE TABLE IF NOT EXISTS accounts (username TEXT PRIMARY KEY, salt TEXT, hash TEXT, progress TEXT, week TEXT, round TEXT, tries INTEGER NOT NULL DEFAULT 0, tried_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, username TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS daily (day TEXT, kind TEXT, n INTEGER NOT NULL, PRIMARY KEY (day, kind))`,
];
let tablesReady;

const LESSONS = [1, 2, 3, 4].flatMap((m) => [1, 2, 3, 4].map((l) => `${m}.${l}`));
export const QUESTIONS = [
  ...Array.from({ length: 8 }, (_, i) => `before${i + 1}`),
  ...Array.from({ length: 8 }, (_, i) => `after${i + 1}`),
  ...LESSONS.map((l) => `feel${l}`),
];
/** Feedback form choices. Keep in step with EmpowerHER/src/online/feedback.ts. */
const WHY = ['new', 'use', 'brave', 'easy'];
const BETTER = ['words', 'short', 'examples', 'language', 'phone', 'nothing'];
const MORE = ['no', 'little', 'lot'];

class Stop extends Error {
  constructor(status, error) {
    super(error);
    this.status = status;
  }
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
  'Access-Control-Max-Age': '86400',
};
const json = (data, status = 200) => Response.json(data, { status, headers: { ...CORS, 'Cache-Control': 'no-store' } });

// Helpers

const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const randomHex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const text = (s) => new TextEncoder().encode(s);
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', text(s)));

/** A fair random number from 0 to max - 1. */
function pick(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  for (;;) {
    const [n] = crypto.getRandomValues(new Uint32Array(1));
    if (n < limit) return n % max;
  }
}
const newPassword = () => [...Array.from({ length: 3 }, () => WORDS[pick(WORDS.length)]), 10 + pick(90)].join('-');

// The app always makes the password, so it is never one she uses somewhere else. 10,000 rounds stay inside the free plan's time limit.
async function scramble(password, salt) {
  const key = await crypto.subtle.importKey('raw', text(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text(salt), iterations: 10_000 }, key, 256));
}
async function same(a, b) {
  const [x, y] = await Promise.all([sha(a), sha(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

const cleanUser = (v) => (typeof v === 'string' ? v.trim().toLowerCase() : '');
const cleanPassword = (v) => (typeof v === 'string' ? v.trim().toLowerCase().replace(/[\s-]+/g, '-') : '');
const today = () => new Date().toISOString().slice(0, 10);
/** The Monday of this week: weeks, not days, so nobody can be picked out by a date. */
function thisWeek() {
  const now = Date.now();
  return new Date(now - ((new Date(now).getUTCDay() + 6) % 7) * DAY_MS).toISOString().slice(0, 10);
}
const round = (env) => env.ROUND || 'test';

async function body(req) {
  const raw = await req.text();
  if (raw.length > MAX_BODY) throw new Stop(413, 'too_big');
  try {
    const data = JSON.parse(raw);
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {}
  throw new Stop(400, 'bad_request');
}

async function underLimit(env, kind) {
  const row = await env.DB.prepare(`INSERT INTO daily VALUES (?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1 RETURNING n`).bind(today(), kind).first();
  if (row.n > DAILY[kind]) throw new Stop(429, 'busy');
}

const codeOf = (v) => {
  if (typeof v !== 'string' || !/^[a-z0-9]{20}$/.test(v)) throw new Stop(400, 'bad_code');
  return v;
};

// Accounts (web test version only)

const bearer = (req) => (req.headers.get('Authorization') ?? '').replace(/^Bearer /, '');

async function signedIn(req, env) {
  const row = await env.DB.prepare(`SELECT username FROM sessions WHERE token = ?`).bind(await sha(bearer(req))).first();
  if (!row) throw new Stop(401, 'signed_out');
  return row.username;
}

async function openSession(env, username) {
  const token = randomHex(32);
  // Only a scrambled copy is kept, so the database never holds a key that works.
  await env.DB.prepare(`INSERT INTO sessions VALUES (?, ?)`).bind(await sha(token), username).run();
  return token;
}

async function signUp(req, env) {
  const username = cleanUser((await body(req)).username);
  if (!/^[a-z0-9]{3,20}$/.test(username)) throw new Stop(400, 'bad_username');
  // A long number could be a phone or ID number.
  if (/\d{6}/.test(username)) throw new Stop(400, 'bad_username');
  await underLimit(env, 'signup');
  const password = newPassword();
  const salt = randomHex(16);
  const made = await env.DB.prepare(`INSERT INTO accounts (username, salt, hash, week, round) VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`)
    .bind(username, salt, await scramble(password, salt), thisWeek(), round(env))
    .run();
  if (!made.meta.changes) throw new Stop(409, 'taken');
  return json({ username, password, token: await openSession(env, username) });
}

async function signIn(req, env) {
  const data = await body(req);
  const username = cleanUser(data.username);
  const row = await env.DB.prepare(`SELECT * FROM accounts WHERE username = ?`).bind(username).first();
  const now = Date.now();
  // A lock ends 15 minutes after the last counted wrong try.
  const tries = row && now - row.tried_at < LOCK_MS ? row.tries : 0;
  if (tries >= MAX_TRIES) throw new Stop(429, 'wait');
  const ok = !!row && (await same(await scramble(cleanPassword(data.password), row.salt), row.hash));
  if (!ok) {
    if (row) {
      await env.DB.prepare(`UPDATE accounts SET tries = CASE WHEN ? - tried_at < ? THEN tries + 1 ELSE 1 END, tried_at = ? WHERE username = ?`).bind(now, LOCK_MS, now, username).run();
    }
    throw new Stop(401, 'no_match');
  }
  await env.DB.prepare(`UPDATE accounts SET tries = 0 WHERE username = ?`).bind(username).run();
  return json({ username, token: await openSession(env, username), progress: row.progress ? JSON.parse(row.progress) : null });
}

/** A new password for one account. Every phone that was signed in is signed out. Returns null if there is no such account. */
async function resetPassword(env, username) {
  const password = newPassword();
  const salt = randomHex(16);
  const hash = await scramble(password, salt);
  const [done] = await env.DB.batch([
    env.DB.prepare(`UPDATE accounts SET salt = ?, hash = ?, tries = 0 WHERE username = ?`).bind(salt, hash, username),
    env.DB.prepare(`DELETE FROM sessions WHERE username = ?`).bind(username),
  ]);
  return done.meta.changes ? password : null;
}

// Counts, answers and feedback

async function count(req, env) {
  const { event } = await body(req);
  if (event !== 'start' && event !== 'finish') throw new Stop(400, 'bad_request');
  await underLimit(env, 'count');
  await env.DB.prepare(`INSERT INTO counts VALUES (?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1`).bind(round(env), thisWeek(), event).run();
  return json({ ok: true });
}

async function saveAnswers(req, env) {
  const data = await body(req);
  const code = codeOf(data.code);
  const list = Object.entries(data.answers ?? {}).filter(([q, v]) => QUESTIONS.includes(q) && Number.isInteger(v) && v >= 0 && v <= 4);
  if (!list.length) throw new Stop(400, 'bad_request');
  await underLimit(env, 'answers');
  // The first answer always stays: doing a lesson again never changes her "before" score.
  await env.DB.batch(list.map(([q, v]) => env.DB.prepare(`INSERT INTO answers VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`).bind(code, q, v, thisWeek(), round(env))));
  return json({ ok: true });
}

/** Her own words: short, and with long numbers and email addresses taken out. */
const words = (v) =>
  typeof v === 'string'
    ? v
        .slice(0, 300)
        .replace(/\S+@\S+/g, '[removed]')
        .replace(/\+?\d(?:[\s().-]*\d){6,}/g, '[removed]')
        .trim() || undefined
    : undefined;
const some = (v, allowed) => (Array.isArray(v) ? allowed.filter((x) => v.includes(x)) : []);

async function saveFeedback(req, env) {
  const data = await body(req);
  const code = codeOf(data.code);
  const f = data.feedback ?? {};
  const level = Number.isInteger(f.course) && f.course >= 0 && f.course <= 4 ? f.course : undefined;
  const clean = {
    course: level,
    helped: some(f.helped, [1, 2, 3, 4]),
    why: some(f.why, WHY),
    whyText: words(f.whyText),
    better: some(f.better, BETTER),
    betterText: words(f.betterText),
    confident: MORE.includes(f.confident) ? f.confident : undefined,
  };
  await underLimit(env, 'feedback');
  await env.DB.prepare(`INSERT INTO feedback VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING`).bind(code, JSON.stringify(clean), thisWeek(), round(env)).run();
  return json({ ok: true });
}

async function erase(req, env) {
  const code = codeOf((await body(req)).code);
  await env.DB.batch([env.DB.prepare(`DELETE FROM answers WHERE code = ?`).bind(code), env.DB.prepare(`DELETE FROM feedback WHERE code = ?`).bind(code)]);
  return json({ ok: true });
}

// Admin: the results page, spreadsheets and password resets

async function isAdmin(req, env) {
  if ((env.ADMIN_PASSWORD ?? '').length < 16) throw new Stop(503, 'admin_password_too_short');
  if (!(await same(bearer(req), env.ADMIN_PASSWORD))) throw new Stop(401, 'no_match');
}

/** One row per code, one column per question. */
async function answerTable(env, which) {
  const { results } = await env.DB.prepare(`SELECT * FROM answers WHERE round = ? ORDER BY code`).bind(which).all();
  const people = new Map();
  for (const r of results) people.set(r.code, { ...people.get(r.code), [r.question]: r.value });
  return people;
}
async function feedbackList(env, which) {
  const { results } = await env.DB.prepare(`SELECT * FROM feedback WHERE round = ? ORDER BY code`).bind(which).all();
  return results.map((r) => ({ code: r.code, week: r.week, ...JSON.parse(r.data) }));
}

async function stats(env, which) {
  const [counts, accounts, people, feedback] = await Promise.all([
    env.DB.prepare(`SELECT event, SUM(n) AS n FROM counts WHERE round = ? GROUP BY event`).bind(which).all(),
    env.DB.prepare(`SELECT COUNT(*) AS n FROM accounts WHERE round = ?`).bind(which).first(),
    answerTable(env, which),
    feedbackList(env, which),
  ]);
  const total = (event) => counts.results.find((r) => r.event === event)?.n ?? 0;
  const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null);
  const all = [...people.values()];
  // Before and after are compared only for people, and questions, answered both times.
  const pair = (i) => all.filter((p) => p[`before${i}`] !== undefined && p[`after${i}`] !== undefined);
  const each = Array.from({ length: 8 }, (_, k) => k + 1).map((i) => ({ i, n: pair(i).length, before: mean(pair(i).map((p) => p[`before${i}`])), after: mean(pair(i).map((p) => p[`after${i}`])) }));
  // Each person counts once: her own average first, then the average of everyone.
  const both = all
    .map((p) => {
      const q = each.map((e) => e.i).filter((i) => p[`before${i}`] !== undefined && p[`after${i}`] !== undefined);
      return q.length ? { before: mean(q.map((i) => p[`before${i}`])), after: mean(q.map((i) => p[`after${i}`])) } : null;
    })
    .filter(Boolean);
  const feel = (l) => all.map((p) => p[`feel${l}`]).filter((v) => v !== undefined);
  return {
    round: round(env),
    showing: which,
    started: total('start'),
    finished: total('finish'),
    sharing: people.size,
    accounts: accounts.n,
    confidence: {
      n: both.length,
      before: mean(both.map((p) => p.before)),
      after: mean(both.map((p) => p.after)),
      up: both.filter((p) => p.after > p.before).length,
      same: both.filter((p) => p.after === p.before).length,
      down: both.filter((p) => p.after < p.before).length,
      each,
    },
    feel: LESSONS.map((l) => ({ lesson: l, n: feel(l).length, mean: mean(feel(l)), faces: [0, 1, 2, 3, 4].map((v) => feel(l).filter((x) => x === v).length) })),
    feedback: feedback.map(({ code, ...f }) => f),
  };
}

/** One spreadsheet cell. A leading = + - @ is made harmless, because she can type anything. */
const cell = (v) => {
  let t = v === undefined || v === null ? '' : Array.isArray(v) ? v.join('; ') : String(v);
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return /[",\n\r]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
};
const csv = (columns, rows) =>
  new Response('\uFEFF' + [columns, ...rows].map((r) => r.map(cell).join(',')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store' } });

async function admin(req, env, url) {
  await isAdmin(req, env);
  const which = url.searchParams.get('round') === 'real' ? 'real' : 'test';
  switch (`${req.method} ${url.pathname}`) {
    case 'GET /admin/stats':
      return json(await stats(env, which));
    case 'GET /admin/answers.csv': {
      const people = await answerTable(env, which);
      return csv(['code', ...QUESTIONS], [...people].map(([code, p]) => [code, ...QUESTIONS.map((q) => p[q])]));
    }
    case 'GET /admin/feedback.csv': {
      const cols = ['code', 'week', 'course', 'helped', 'why', 'whyText', 'better', 'betterText', 'confident'];
      return csv(cols, (await feedbackList(env, which)).map((f) => cols.map((c) => f[c])));
    }
    case 'POST /admin/reset': {
      const password = await resetPassword(env, cleanUser((await body(req)).username));
      if (!password) throw new Stop(404, 'no_account');
      return json({ password });
    }
    // Only ever the test round: real answers cannot be wiped from this page.
    case 'POST /admin/clear-test':
      await env.DB.batch([
        env.DB.prepare(`DELETE FROM sessions WHERE username IN (SELECT username FROM accounts WHERE round = 'test')`),
        ...['accounts', 'counts', 'answers', 'feedback'].map((t) => env.DB.prepare(`DELETE FROM ${t} WHERE round = 'test'`)),
      ]);
      return json({ ok: true });
  }
  throw new Stop(404, 'not_found');
}

async function handle(req, env) {
  const url = new URL(req.url);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method === 'GET' && url.pathname === '/admin') return adminPage();
  if (req.method === 'GET' && url.pathname === '/') return json({ ok: true, app: 'EmpowerHER' });

  tablesReady ??= env.DB.batch(TABLES.map((t) => env.DB.prepare(t))).catch((e) => {
    tablesReady = undefined;
    throw e;
  });
  await tablesReady;

  if (url.pathname.startsWith('/admin/')) return admin(req, env, url);
  switch (`${req.method} ${url.pathname}`) {
    case 'POST /count':
      return count(req, env);
    case 'POST /answers':
      return saveAnswers(req, env);
    case 'POST /feedback':
      return saveFeedback(req, env);
    case 'POST /erase':
      return erase(req, env);
    case 'POST /signup':
      return signUp(req, env);
    case 'POST /signin':
      return signIn(req, env);
    case 'GET /progress': {
      const row = await env.DB.prepare(`SELECT progress FROM accounts WHERE username = ?`).bind(await signedIn(req, env)).first();
      return json({ progress: row?.progress ? JSON.parse(row.progress) : null });
    }
    case 'PUT /progress': {
      const username = await signedIn(req, env);
      await env.DB.prepare(`UPDATE accounts SET progress = ? WHERE username = ?`).bind(JSON.stringify(await body(req)), username).run();
      return json({ ok: true });
    }
    // She is still signed in but lost her password: she can get a new one herself.
    case 'POST /password': {
      const username = await signedIn(req, env);
      const password = await resetPassword(env, username);
      return json({ password, token: await openSession(env, username) });
    }
    case 'DELETE /account': {
      const username = await signedIn(req, env);
      await env.DB.batch([env.DB.prepare(`DELETE FROM sessions WHERE username = ?`).bind(username), env.DB.prepare(`DELETE FROM accounts WHERE username = ?`).bind(username)]);
      return json({ ok: true });
    }
  }
  throw new Stop(404, 'not_found');
}

export default {
  async fetch(req, env) {
    try {
      return await handle(req, env);
    } catch (e) {
      if (e instanceof Stop) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: 'server' }, 500);
    }
  },
};
