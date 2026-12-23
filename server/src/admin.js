// The results page at /admin. It holds no data itself: it asks for the admin password, then loads the numbers.
// Everything people typed is put on the page with textContent, never as HTML.

const STATEMENTS = [
  'I believe my voice matters.',
  'I have skills I can use to earn money.',
  'I am willing to try new things.',
  'I am not afraid of making mistakes.',
  'I can manage my own money.',
  'I can learn new skills.',
  'I am ready to take a first step.',
  'My future can be better.',
];

const PAGE = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>EmpowerHER results</title>
<style nonce="NONCE">
  body { margin: 0; background: #FBF0F3; color: #3A1F47; font: 16px/1.5 Nunito, system-ui, sans-serif; }
  main { max-width: 860px; margin: 0 auto; padding: 24px 16px 60px; }
  h1, h2 { color: #5B2A6E; line-height: 1.2; } h2 { margin: 0 0 8px; font-size: 20px; }
  section { background: #fff; border-radius: 20px; padding: 18px; margin: 16px 0; overflow-x: auto; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; }
  .tile b { display: block; font-size: 32px; color: #5B2A6E; }
  table { border-collapse: collapse; width: 100%; } th, td { text-align: left; padding: 6px 10px 6px 0; border-top: 1px solid #F3E6EE; }
  td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
  input, select, button { font: inherit; min-height: 44px; border-radius: 14px; padding: 0 14px; border: 2px solid #D9C3E0; background: #fff; color: inherit; }
  button { background: #5B2A6E; border-color: #5B2A6E; color: #fff; font-weight: 700; cursor: pointer; }
  button.plain { background: #fff; color: #5B2A6E; } button.danger { background: #A33A22; border-color: #A33A22; }
  .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; } .note { color: #6F5579; font-size: 14px; }
  .new { font-size: 22px; font-weight: 800; user-select: all; } [hidden] { display: none !important; }
</style>
<main>
  <h1>EmpowerHER results</h1>
  <form id="in" class="row"><label for="pw">Admin password</label><input id="pw" type="password" autocomplete="current-password" required><button>Open</button></form>
  <p id="msg" role="status"></p>
  <div id="out" hidden>
    <div class="row"><label for="round">Show</label><select id="round"><option value="test">Test round (CSB)</option><option value="real">Real learners</option></select><button id="again" class="plain" type="button">Refresh</button></div>
    <p id="now" class="note"></p>
    <section><div id="tiles" class="tiles"></div></section>
    <section><h2>Confidence, Module 1 and Module 4</h2><p id="conf"></p><table id="each"></table><p class="note">Faces are scored 0 (Not yet) to 4 (Very good). Only people who answered both times are compared.</p></section>
    <section><h2>"How confident do you feel today?" after each lesson</h2><table id="feel"></table></section>
    <section><h2>Feedback form</h2><div id="fb"></div></section>
    <section><h2>Spreadsheets</h2><p class="note">These have one row per person. Share totals with others, not single rows.</p><div class="row"><button type="button" class="plain" data-csv="answers">Download answers</button><button type="button" class="plain" data-csv="feedback">Download feedback</button></div></section>
    <section><h2>Forgotten password</h2><p class="note">Type her username to make a new password. Her old one stops working and her saved place stays.</p><form id="reset" class="row"><label for="user">Username</label><input id="user" autocapitalize="off" autocomplete="off" required><button>Make a new password</button></form><p id="new" role="status"></p></section>
    <section><h2>Clear the test round</h2><p class="note">Deletes every test account, answer, count and feedback form. Do this before real learners start.</p><button id="clear" type="button" class="danger">Delete all test data</button></section>
  </div>
</main>
<script nonce="NONCE">
  const STATEMENTS = ${JSON.stringify(STATEMENTS)};
  const FACES = ['Not yet', 'A little', 'Okay', 'Good', 'Very good'];
  const COURSE = ['Not good', 'A little good', 'Okay', 'Good', 'Very good'];
  const MODULES = ['', 'My strengths', 'Phone and online', 'Money', 'My business'];
  const LABELS = { new: 'I learned something new', use: 'I can use it now', brave: 'I feel braver', easy: 'It was easy to follow', words: 'Easier words', short: 'Shorter lessons', examples: 'More examples', language: 'My language', phone: 'Phone problems', nothing: 'Nothing', no: 'No', little: 'A little', lot: 'A lot' };
  const $ = (id) => document.getElementById(id);
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
  const num = (x) => (x === null ? '–' : x.toFixed(1));
  let password = '';
  const ERRORS = { no_match: 'That password is not right.', admin_password_too_short: 'The admin password is missing or shorter than 16 characters. Set a longer one (README, step 6).', no_account: 'There is no account with that username.' };
  async function call(path, options = {}) {
    const res = await fetch(path, { ...options, headers: { Authorization: 'Bearer ' + password, 'Content-Type': 'application/json' } });
    if (!res.ok) { const e = (await res.json().catch(() => ({}))).error; throw new Error(ERRORS[e] || 'Something went wrong. Try again.'); }
    return res;
  }
  const tableOf = (t, head, rows) => t.replaceChildren(...[head, ...rows].map((r, i) => { const tr = el('tr'); tr.append(...r.map((c, j) => el(i ? 'td' : 'th', c, j ? 'n' : ''))); return tr; }));
  function tally(title, names, lists) {
    const box = el('div'); box.append(el('h3', title)); const t = el('table');
    tableOf(t, ['Answer', 'People'], names.map(([id, name]) => [name, String(lists.filter((l) => l.includes(id)).length)]));
    box.append(t); return box;
  }
  function comments(title, list) { const box = el('div'); box.append(el('h3', title)); const ul = el('ul'); ul.append(...list.map((c) => el('li', c))); box.append(list.length ? ul : el('p', 'Nothing yet.', 'note')); return box; }
  async function load() {
    const d = await (await call('/admin/stats?round=' + $('round').value)).json();
    $('now').textContent = 'New data is being saved as: ' + (d.round === 'real' ? 'real learners' : 'test round') + '.';
    $('tiles').replaceChildren(...[['Started', d.started], ['Finished', d.finished], ['Sharing answers', d.sharing], ['Feedback forms', d.feedback.length], ['Web accounts', d.accounts]].map(([k, v]) => { const t = el('div', undefined, 'tile'); t.append(el('b', String(v)), k); return t; }));
    const c = d.confidence;
    $('conf').textContent = c.n ? 'Average went from ' + num(c.before) + ' to ' + num(c.after) + ' out of 4 (' + c.n + (c.n === 1 ? ' person' : ' people') + '). Higher: ' + c.up + ', same: ' + c.same + ', lower: ' + c.down + '.' : 'Nobody has answered both times yet.';
    tableOf($('each'), ['Statement', 'Module 1', 'Module 4', 'People'], c.each.map((e) => [STATEMENTS[e.i - 1], num(e.before), num(e.after), String(e.n)]));
    tableOf($('feel'), ['Lesson', ...FACES, 'Average', 'People'], d.feel.map((f) => [f.lesson, ...f.faces.map(String), num(f.mean), String(f.n)]));
    const f = d.feedback; const pairs = (ids) => ids.map((id) => [id, LABELS[id]]);
    $('fb').replaceChildren(
      tally('How was the course?', COURSE.map((n, i) => [i, n]), f.map((x) => [x.course])),
      tally('What helped you most?', [1, 2, 3, 4].map((m) => [m, 'Module ' + m + ': ' + MODULES[m]]), f.map((x) => x.helped)),
      tally('Why did it help?', pairs(['new', 'use', 'brave', 'easy']), f.map((x) => x.why)), comments('In their own words: why', f.map((x) => x.whyText).filter(Boolean)),
      tally('What can we make better?', pairs(['words', 'short', 'examples', 'language', 'phone', 'nothing']), f.map((x) => x.better)), comments('In their own words: make better', f.map((x) => x.betterText).filter(Boolean)),
      tally('Did the course help you feel more confident?', pairs(['no', 'little', 'lot']), f.map((x) => [x.confident])));
    $('in').hidden = true; $('out').hidden = false; $('msg').textContent = '';
  }
  const run = (fn, where = 'msg') => async (e) => { e?.preventDefault?.(); try { await fn(e); } catch (x) { $(where).textContent = x.message; } };
  $('in').onsubmit = run(async () => { password = $('pw').value; await load(); });
  $('round').onchange = run(load); $('again').onclick = run(load);
  document.querySelectorAll('[data-csv]').forEach((b) => (b.onclick = run(async () => {
    const which = $('round').value; const blob = await (await call('/admin/' + b.dataset.csv + '.csv?round=' + which)).blob();
    const a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'empowerher-' + b.dataset.csv + '-' + which + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  })));
  $('reset').onsubmit = run(async () => { $('new').textContent = ''; const r = await (await call('/admin/reset', { method: 'POST', body: JSON.stringify({ username: $('user').value }) })).json(); $('new').replaceChildren('New password: ', el('span', r.password, 'new')); }, 'new');
  $('clear').onclick = run(async () => { if (prompt('This cannot be undone. Type DELETE to delete all test data.') !== 'DELETE') return; await call('/admin/clear-test', { method: 'POST' }); await load(); });
</script>
</html>`;

export function adminPage() {
  const nonce = crypto.randomUUID();
  return new Response(PAGE.replaceAll('NONCE', nonce), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': `default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'`,
    },
  });
}
