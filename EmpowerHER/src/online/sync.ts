import { AppState, Platform } from 'react-native';

import { LESSONS, LessonId, useStore } from '@/store';

import { api, ApiError } from './api';
import { ONLINE, WEB_ACCOUNTS } from './config';
import { applyPlace, makePlace } from './place';
import { useOnline } from './store';

// Sends the small amount of data for the school project (user decision, 23 December 2026):
// - one count when she starts lesson 1.1 and one when she finishes 4.4, with no code. Only after she has seen the note about it.
// - her face answers and feedback, under a random code, only if she said yes (or pressed Send on the form).
// With no internet it all waits on the phone and goes the next time. It never stops or slows a lesson.

const SOON_MS = 1500;
const RETRY_MS = 60_000;

/** Copy her first answers when a lesson is finished, so doing the lesson again does not change them. */
function copyAnswers() {
  const { lessons, answers: a } = useStore.getState();
  const { copied, answers } = useOnline.getState();
  const ids = LESSONS.filter((id) => lessons[id].done && !copied.includes(id));
  if (!ids.length) return;
  const add = { ...answers };
  const put = (key: string, v: (typeof answers)[string] | null | undefined) => {
    if (v !== null && v !== undefined && add[key] === undefined) add[key] = v;
  };
  for (const id of ids) {
    put(`feel${id}`, lessons[id].feel);
    if (id === '1.1') a.meterBefore.forEach((v, i) => put(`before${i + 1}`, v));
    if (id === '4.4') a.meterAfter.forEach((v, i) => put(`after${i + 1}`, v));
  }
  useOnline.setState({ answers: add, copied: [...copied, ...ids] });
  if (ids.includes('4.4')) countOnce('finished');
}

/** Counted once per phone, and never before she has seen the note that says so. */
function countOnce(what: 'started' | 'finished') {
  const on = useOnline.getState();
  if (on.share !== undefined && !on[what]) useOnline.setState({ [what]: 'wait' });
}

/** The lesson page calls this when she opens a lesson. */
export function lessonOpened(id: LessonId) {
  if (ONLINE && id === '1.1') countOnce('started');
}

let running = false;
let again = false;
let timer: ReturnType<typeof setTimeout> | undefined;

function later(ms: number) {
  clearTimeout(timer);
  timer = setTimeout(sendAll, ms);
}

async function sendAll() {
  if (running) {
    again = true;
    return;
  }
  running = true;
  let failed = false;
  const now = useOnline.getState;
  const { epoch } = now();
  /** One thing to send. If it fails, the others are still tried. An answer that comes after "Delete my data" changes nothing. */
  const send = async (go: () => Promise<unknown>, done: () => void, refused?: (e: ApiError) => boolean) => {
    if (now().epoch !== epoch) return;
    try {
      await go();
    } catch (e) {
      if (!(e instanceof ApiError && refused?.(e))) {
        failed = true;
        return;
      }
    }
    if (now().epoch === epoch) done();
  };

  for (const code of now().erase.codes)
    await send(
      () => api('POST', '/erase', { code }),
      () => useOnline.setState((st) => ({ erase: { ...st.erase, codes: st.erase.codes.filter((c) => c !== code) } })),
    );
  for (const token of now().erase.tokens)
    await send(
      () => api('DELETE', '/account', undefined, token),
      () => useOnline.setState((st) => ({ erase: { ...st.erase, tokens: st.erase.tokens.filter((t) => t !== token) } })),
      (e) => e.status === 401, // Already gone.
    );

  if (now().started === 'wait') await send(() => api('POST', '/count', { event: 'start' }), () => useOnline.setState({ started: 'sent' }));
  if (now().finished === 'wait') await send(() => api('POST', '/count', { event: 'finish' }), () => useOnline.setState({ finished: 'sent' }));

  const { code, share, answers, sent } = now();
  /** She may have said no while it was going: then the code is new and nothing is marked as sent. */
  const sameCode = () => now().code === code;
  const fresh = Object.entries(answers).filter(([q]) => !sent[q]);
  if (share && fresh.length)
    await send(
      () => api('POST', '/answers', { code, answers: Object.fromEntries(fresh) }),
      () => sameCode() && useOnline.setState((st) => ({ sent: { ...st.sent, ...Object.fromEntries(fresh.map(([q]) => [q, true as const])) } })),
    );
  if (now().feedbackSend === 'wait' && sameCode())
    await send(
      () => api('POST', '/feedback', { code, feedback: now().feedback }),
      () => sameCode() && useOnline.setState({ feedbackSend: 'sent' }),
    );

  const account = WEB_ACCOUNTS ? now().account : undefined;
  if (account) {
    const place = makePlace();
    const text = JSON.stringify(place);
    if (text !== now().savedPlace)
      await send(
        () => api('PUT', '/progress', place, account.token),
        () => useOnline.setState({ savedPlace: text }),
        (e) => signedOut(e, account.token),
      );
  }

  running = false;
  if (again) {
    again = false;
    later(0);
  } else if (failed) later(RETRY_MS);
}

/** Her password was changed on another phone, or by us: she signs in again. Her work on this phone stays. */
function signedOut(e: ApiError, token: string) {
  if (e.status !== 401) return false;
  // Only if it is still the same sign-in: she may have made a new password a moment ago.
  if (useOnline.getState().account?.token === token) useOnline.setState({ account: undefined });
  return true;
}

let begun = false;

/** Called once by the root layout, when both stores have loaded. */
export function startSync() {
  if (!ONLINE || begun) return;
  begun = true;
  copyAnswers();
  useStore.subscribe((st, was) => {
    if (st.lessons !== was.lessons) copyAnswers();
    if (useOnline.getState().account) later(SOON_MS);
  });
  useOnline.subscribe((st, was) => {
    // She saw the note after she had already begun (she used the app before this was added).
    if (st.share !== was.share) {
      const { lessons } = useStore.getState();
      if (lessons['1.1'].done || lessons['1.1'].beat > 0) countOnce('started');
      if (lessons['4.4'].done) countOnce('finished');
    }
    if (st.share !== was.share || st.started !== was.started || st.finished !== was.finished || st.feedbackSend !== was.feedbackSend || st.answers !== was.answers || st.erase !== was.erase || st.account !== was.account) later(SOON_MS);
  });
  AppState.addEventListener('change', (state) => state === 'active' && later(SOON_MS));
  if (Platform.OS === 'web') window.addEventListener('online', () => later(0));
  void openPlace().finally(() => later(0));
}

/** On opening: bring in anything she did on another phone, before this phone's place is saved. */
async function openPlace() {
  const { account, epoch } = useOnline.getState();
  if (!WEB_ACCOUNTS || !account) return;
  try {
    const { progress } = await api<{ progress: Parameters<typeof applyPlace>[0] }>('GET', '/progress', undefined, account.token);
    if (useOnline.getState().epoch === epoch) applyPlace(progress);
  } catch (e) {
    if (e instanceof ApiError) signedOut(e, account.token);
  }
}

// Accounts (web test version only)

export async function signUp(username: string) {
  const r = await api<{ username: string; password: string; token: string }>('POST', '/signup', { username });
  useOnline.setState({ account: { username: r.username, token: r.token }, savedPlace: undefined });
  return r.password;
}

export async function signIn(username: string, password: string) {
  const r = await api<{ username: string; token: string; progress: Parameters<typeof applyPlace>[0] }>('POST', '/signin', { username, password });
  applyPlace(r.progress);
  useOnline.setState({ account: { username: r.username, token: r.token }, savedPlace: undefined });
}

export async function newPassword() {
  const { account } = useOnline.getState();
  if (!account) throw new ApiError('signed_out', 401);
  try {
    const r = await api<{ password: string; token: string }>('POST', '/password', undefined, account.token);
    useOnline.setState({ account: { ...account, token: r.token } });
    return r.password;
  } catch (e) {
    if (e instanceof ApiError) signedOut(e, account.token);
    throw e;
  }
}
