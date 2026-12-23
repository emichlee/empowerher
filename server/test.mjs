// Starts the real service on this computer with an empty database and checks every part. Run: npm test
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 8799;
const URL_ = `http://127.0.0.1:${PORT}`;
const ADMIN = 'test-admin-password-1234';
const dir = mkdtempSync(join(tmpdir(), 'empowerher-'));
const dev = spawn('npx', ['wrangler', 'dev', '--port', PORT, '--persist-to', dir, '--var', `ADMIN_PASSWORD:${ADMIN}`], { detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
let log = '';
dev.stdout.on('data', (d) => (log += d));
dev.stderr.on('data', (d) => (log += d));

const call = async (method, path, data, token) => {
  const res = await fetch(URL_ + path, { method, body: data && JSON.stringify(data), headers: token ? { Authorization: `Bearer ${token}` } : {} });
  const raw = await res.text();
  return { status: res.status, data: res.headers.get('content-type')?.includes('json') ? JSON.parse(raw) : raw };
};
const A = 'a'.repeat(20);
const B = 'b'.repeat(20);

const tests = {
  async 'accounts: sign up, sign in, save my place'() {
    const up = await call('POST', '/signup', { username: 'SunnyMango' });
    assert.equal(up.status, 200);
    assert.match(up.data.password, /^[a-z]+-[a-z]+-[a-z]+-\d\d$/);
    assert.equal((await call('POST', '/signup', { username: 'sunnymango' })).data.error, 'taken');
    for (const username of ['ab', 'has space', 'x0123456789', '', undefined]) assert.equal((await call('POST', '/signup', { username })).data.error, 'bad_username');
    assert.equal((await call('PUT', '/progress', { v: 1 }, up.data.token)).status, 200);
    // Capitals and spaces in the password are fine.
    const back = await call('POST', '/signin', { username: ' SUNNYMANGO ', password: up.data.password.toUpperCase().replaceAll('-', ' ') });
    assert.deepEqual(back.data.progress, { v: 1 });
    assert.equal((await call('GET', '/progress', undefined, 'nope')).status, 401);
    assert.equal((await call('GET', '/progress')).status, 401);
  },
  async 'forgotten password: the admin makes a new one and her place is kept'() {
    const up = (await call('POST', '/signup', { username: 'forgetful' })).data;
    await call('PUT', '/progress', { v: 7 }, up.token);
    assert.equal((await call('POST', '/admin/reset', { username: 'forgetful' })).status, 401);
    assert.equal((await call('POST', '/admin/reset', { username: 'forgetful' }, up.token)).status, 401);
    assert.equal((await call('POST', '/admin/reset', { username: 'nobody' }, ADMIN)).data.error, 'no_account');
    const { password } = (await call('POST', '/admin/reset', { username: 'Forgetful' }, ADMIN)).data;
    assert.notEqual(password, up.password);
    assert.equal((await call('POST', '/signin', { username: 'forgetful', password: up.password })).data.error, 'no_match');
    assert.equal((await call('GET', '/progress', undefined, up.token)).status, 401);
    const back = await call('POST', '/signin', { username: 'forgetful', password });
    assert.equal(back.status, 200);
    assert.deepEqual(back.data.progress, { v: 7 });
  },
  async 'still signed in: she can make a new password herself'() {
    const up = (await call('POST', '/signup', { username: 'selfhelp' })).data;
    const got = (await call('POST', '/password', undefined, up.token)).data;
    assert.equal((await call('POST', '/signin', { username: 'selfhelp', password: up.password })).status, 401);
    assert.equal((await call('POST', '/signin', { username: 'selfhelp', password: got.password })).status, 200);
    assert.equal((await call('GET', '/progress', undefined, got.token)).status, 200);
  },
  async 'wrong passwords lock the account, and a reset opens it'() {
    const up = (await call('POST', '/signup', { username: 'locked' })).data;
    for (let i = 0; i < 10; i++) assert.equal((await call('POST', '/signin', { username: 'locked', password: 'x' })).status, 401);
    assert.equal((await call('POST', '/signin', { username: 'locked', password: up.password })).data.error, 'wait');
    const { password } = (await call('POST', '/admin/reset', { username: 'locked' }, ADMIN)).data;
    assert.equal((await call('POST', '/signin', { username: 'locked', password })).status, 200);
  },
  async 'delete my data removes the account'() {
    const up = (await call('POST', '/signup', { username: 'goodbye' })).data;
    assert.equal((await call('DELETE', '/account', undefined, up.token)).status, 200);
    assert.equal((await call('POST', '/signin', { username: 'goodbye', password: up.password })).status, 401);
    assert.equal((await call('POST', '/signup', { username: 'goodbye' })).status, 200);
  },
  async 'counts, answers, feedback, results and erasing'() {
    for (const event of ['start', 'start', 'finish']) assert.equal((await call('POST', '/count', { event })).status, 200);
    assert.equal((await call('POST', '/count', { event: 'other' })).status, 400);
    await call('POST', '/answers', { code: A, answers: { before1: 1, before2: 2, 'feel1.1': 3, nickname: 4, before3: 9 } });
    // The first answer stays. before2 has no "after", so it is not compared.
    await call('POST', '/answers', { code: A, answers: { before1: 4, after1: 3, after8: 4 } });
    await call('POST', '/answers', { code: B, answers: { before1: 2, after1: 2 } });
    assert.equal((await call('POST', '/answers', { code: 'short', answers: { before1: 1 } })).status, 400);
    const feedback = { course: 4, helped: [3, 9], why: ['use', 'bad'], whyText: '=1+1 call +60 12-345 6789 or me@x.com', better: ['words'], confident: 'lot', secret: 'x' };
    await call('POST', '/feedback', { code: A, feedback });

    assert.equal((await call('GET', '/admin/stats')).status, 401);
    const s = (await call('GET', '/admin/stats?round=test', undefined, ADMIN)).data;
    assert.deepEqual([s.started, s.finished, s.sharing], [2, 1, 2]);
    assert.deepEqual([s.confidence.n, s.confidence.before, s.confidence.after, s.confidence.up, s.confidence.same], [2, 1.5, 2.5, 1, 1]);
    assert.deepEqual(s.feel[0], { lesson: '1.1', n: 1, mean: 3, faces: [0, 0, 0, 1, 0] });
    assert.deepEqual(s.feedback[0].helped, [3]);
    assert.equal(s.feedback[0].whyText, '=1+1 call [removed] or [removed]');
    assert.ok(!('secret' in s.feedback[0]) && !('code' in s.feedback[0]));
    assert.equal((await call('GET', '/admin/stats?round=real', undefined, ADMIN)).data.started, 0);

    const file = (await call('GET', '/admin/feedback.csv', undefined, ADMIN)).data;
    assert.ok(file.includes("'=1+1"));
    assert.ok((await call('GET', '/admin/answers.csv', undefined, ADMIN)).data.includes(`${A},1,2,`));

    await call('POST', '/erase', { code: A });
    const after = (await call('GET', '/admin/stats', undefined, ADMIN)).data;
    assert.deepEqual([after.sharing, after.feedback.length], [1, 0]);
  },
  async 'junk is refused politely'() {
    const res = await fetch(URL_ + '/answers', { method: 'POST', body: 'not json' });
    assert.equal(res.status, 400);
    assert.equal((await call('POST', '/signup', { username: 'big', x: 'x'.repeat(30_000) })).status, 413);
    assert.equal((await call('GET', '/nothing')).status, 404);
    assert.equal((await fetch(URL_ + '/answers', { method: 'OPTIONS' })).headers.get('access-control-allow-origin'), '*');
  },
  async 'clearing the test round removes everything'() {
    assert.equal((await call('POST', '/admin/clear-test')).status, 401);
    assert.equal((await call('POST', '/admin/clear-test', undefined, ADMIN)).status, 200);
    const s = (await call('GET', '/admin/stats', undefined, ADMIN)).data;
    assert.deepEqual([s.started, s.finished, s.sharing, s.accounts, s.feedback.length], [0, 0, 0, 0, 0]);
  },
};

let failed = 0;
try {
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(URL_)).ok) break;
    } catch {}
    if (i > 100) throw new Error(`The service did not start.\n${log}`);
    await new Promise((r) => setTimeout(r, 300));
  }
  for (const [name, run] of Object.entries(tests)) {
    try {
      await run();
      console.log(`ok    ${name}`);
    } catch (e) {
      failed++;
      console.log(`FAIL  ${name}\n${e.stack}`);
    }
  }
} finally {
  process.kill(-dev.pid);
  rmSync(dir, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
